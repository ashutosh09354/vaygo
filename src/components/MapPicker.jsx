import {useEffect,useRef,useState} from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import {LoaderCircle,MapPin,X} from 'lucide-react'

const DEFAULT_CENTER=[12.9716,77.5946]

export default function MapPicker({field,initialCoords,onConfirm,onClose}){
 const mapEl=useRef(null)
 const mapRef=useRef(null)
 const timerRef=useRef(null)
 const start=initialCoords?[initialCoords.lat,initialCoords.lon]:DEFAULT_CENTER
 const [center,setCenter]=useState({lat:start[0],lon:start[1]})
 const [address,setAddress]=useState('Move map or tap to place pin')
 const [loading,setLoading]=useState(false)

 const reverseLookup=(lat,lon)=>{
  clearTimeout(timerRef.current)
  setLoading(true)
  timerRef.current=setTimeout(async()=>{
   try{
    const res=await fetch(`https://photon.komoot.io/reverse?lat=${lat}&lon=${lon}&lang=en`)
    if(!res.ok)throw new Error('reverse failed')
    const data=await res.json()
    const p=data.features?.[0]?.properties
    if(p){
     const title=p.name||[p.housenumber,p.street].filter(Boolean).join(' ')||p.city||p.state
     const sub=[p.district,p.city&&p.city!==title?p.city:null,p.state].filter(Boolean).join(', ')
     setAddress(sub?`${title}, ${sub}`:title||`${lat.toFixed(5)}, ${lon.toFixed(5)}`)
    }else{
     setAddress(`${lat.toFixed(5)}, ${lon.toFixed(5)}`)
    }
   }catch{
    setAddress(`${lat.toFixed(5)}, ${lon.toFixed(5)}`)
   }finally{
    setLoading(false)
   }
  },250)
 }

 useEffect(()=>{
  if(!mapEl.current||mapRef.current)return
  const map=L.map(mapEl.current,{center:start,zoom:15,zoomControl:true})
  L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}',{
   maxZoom:20,
   attribution:'Map data © Google'
  }).addTo(map)
  mapRef.current=map
  reverseLookup(start[0],start[1])

  map.on('moveend',()=>{
   const c=map.getCenter()
   setCenter({lat:c.lat,lon:c.lng})
   reverseLookup(c.lat,c.lng)
  })
  map.on('click',e=>{
   map.panTo(e.latlng)
  })

  return()=>{
   clearTimeout(timerRef.current)
   map.remove()
   mapRef.current=null
  }
 },[])

 const isPickup=field==='from'

 return <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-label={isPickup?'Set pickup location on map':'Set drop location on map'}>
  <div className="w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">
   <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3.5">
    <div>
     <p className="text-xs font-bold uppercase tracking-wide text-yellow-900">{isPickup?'Pickup Location':'Drop Location'}</p>
     <h2 className="text-lg font-extrabold">Drag map or tap to mark location</h2>
    </div>
    <button type="button" onClick={onClose} aria-label="Close map picker" className="rounded-full p-1.5 hover:bg-paper"><X size={18}/></button>
   </div>
   <div className="relative h-80 w-full sm:h-96">
    <div ref={mapEl} className="h-full w-full z-0"/>
    <div className="pointer-events-none absolute inset-0 z-[400] grid place-items-center">
     <div className="-translate-y-4 flex flex-col items-center">
      <div className={`grid h-10 w-10 place-items-center rounded-full border-2 border-white shadow-lg ${isPickup?'bg-yellow-400 text-ink':'bg-ink text-yellow-400'}`}>
       <MapPin size={20}/>
      </div>
      <span className="mt-0.5 h-2 w-2 rounded-full bg-ink/40"/>
     </div>
    </div>
   </div>
   <div className="border-t border-ink/10 p-4">
    <div className="mb-3 flex items-center gap-2.5 rounded-lg bg-paper px-3.5 py-2.5">
     {loading?<LoaderCircle size={16} className="shrink-0 animate-spin text-yellow-900"/>:<MapPin size={16} className={`shrink-0 ${isPickup?'text-yellow-900':'text-ink'}`}/>}
     <p className="truncate text-sm font-semibold text-ink">{address}</p>
    </div>
    <button type="button" onClick={()=>onConfirm(address,center)} className="btn w-full btn-primary text-ink">
     Confirm {isPickup?'Pickup':'Drop'} Location
    </button>
   </div>
  </div>
 </div>
}
