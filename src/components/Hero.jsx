import {lazy,useEffect,useRef,useState} from 'react'
import {ArrowLeft,ArrowUpDown,Check,Clock,LocateFixed,LoaderCircle,Map,MapPin,Navigation,ShieldCheck,Star,X} from 'lucide-react'
import {DRIVERS,POPULAR_PLACES,RIDES} from '../data'
import Deferred from './Deferred'
import PaymentOptions, {PAYMENT_METHODS,formatMoney} from './PaymentOptions'
import AuthModal from './LazyAuthModal'
import {useAuth} from '../auth/AuthContext'

const MapPicker=lazy(()=>import('./MapPicker'))
const Checkout=lazy(()=>import('../pages/Checkout'))

function haversineKm(a,b){
 const R=6371,toRad=d=>d*Math.PI/180
 const dLat=toRad(b.lat-a.lat),dLon=toRad(b.lon-a.lon)
 const h=Math.sin(dLat/2)**2+Math.cos(toRad(a.lat))*Math.cos(toRad(b.lat))*Math.sin(dLon/2)**2
 return Number(Math.max(1.2,2*R*Math.asin(Math.sqrt(h))*1.3).toFixed(1))
}

function estimateKm(from,to,coords){
 if(coords?.from&&coords?.to)return haversineKm(coords.from,coords.to)
 const a=from.trim().toLowerCase(),b=to.trim().toLowerCase()
 if(!a||!b||a===b)return null
 let hash=0
 const s=a+'->'+b
 for(let i=0;i<s.length;i++)hash=(hash*31+s.charCodeAt(i))%997
 return Number((2.2+(hash%145)/10).toFixed(1))
}

function formatPhotonPlace(f){
 const p=f.properties||{}
 const [lon,lat]=f.geometry?.coordinates||[]
 const title=p.name||[p.housenumber,p.street].filter(Boolean).join(' ')||p.city||p.state||'Selected location'
 const sub=[p.street&&p.street!==title?p.street:null,p.district,p.city&&p.city!==title?p.city:null,p.state,p.country].filter(Boolean).join(', ')
 const label=sub?`${title}, ${sub}`:title
 return {id:`${lat},${lon},${label}`,title,subtitle:sub||'India',label,coords:lat!=null&&lon!=null?{lat,lon}:null}
}

function calcFare(r,km){
 if(!km)return r.baseFare
 return Math.round(r.baseFare+km*r.perKm)
}

export default function Hero({ride,setRide,onCheckoutChange}){
 const {user}=useAuth()
 const [trip,setTrip]=useState({from:'',to:''})
 const [coords,setCoords]=useState({from:null,to:null})
 const [mapQuery,setMapQuery]=useState({from:'',to:''})
 const [step,setStep]=useState('route')
 const [activeField,setActiveField]=useState(null)
 const [mapPickerField,setMapPickerField]=useState(null)
 const [suggestions,setSuggestions]=useState([])
 const [searchingPlaces,setSearchingPlaces]=useState(false)
 const [msg,setMsg]=useState('')
 const [locating,setLocating]=useState(false)
 const [booking,setBooking]=useState(null)
 const [showRouteMap,setShowRouteMap]=useState(false)
 const [paymentMethod,setPaymentMethod]=useState('cash')
 const [checkout,setCheckout]=useState(null)
 const [authOpen,setAuthOpen]=useState(false)
 const [resumeCheckout,setResumeCheckout]=useState(false)
 const abortRef=useRef(null)

 const r=RIDES.find(x=>x.id===ride)||RIDES[0]
 const km=estimateKm(trip.from,trip.to,coords)
 const fare=calcFare(r,km)
 const travelMin=km?Math.max(6,Math.round((km/r.speedKmh)*60)):null

 useEffect(()=>{
  if(!user){setCheckout(null);onCheckoutChange(false)}
 },[user,onCheckoutChange])

 useEffect(()=>{
  if(user&&resumeCheckout){
   setResumeCheckout(false)
   openCheckout()
  }
 },[user,resumeCheckout])

 useEffect(()=>{
  if(!activeField){setSuggestions([]);setSearchingPlaces(false);return}
  const query=(activeField==='from'?trip.from:trip.to).trim()
  const other=(activeField==='from'?trip.to:trip.from).trim().toLowerCase()
  const localMatches=POPULAR_PLACES
   .filter(p=>p.toLowerCase()!==other&&(!query||p.toLowerCase().includes(query.toLowerCase())))
   .slice(0,5)
   .map(p=>({id:p,title:p,subtitle:'Bengaluru, Karnataka',label:p,coords:null}))

  if(query.length<2){
   setSuggestions(localMatches)
   setSearchingPlaces(false)
   return
  }

  setSearchingPlaces(true)
  const timer=setTimeout(async()=>{
   abortRef.current?.abort()
   const ctrl=new AbortController()
   abortRef.current=ctrl
   try{
    const res=await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=6&lang=en&lat=20.5937&lon=78.9629`,{signal:ctrl.signal})
    if(!res.ok)throw new Error('search failed')
    const data=await res.json()
    const seen=new Set()
    const remote=(data.features||[]).map(formatPhotonPlace).filter(item=>{
     const key=item.label.toLowerCase()
     if(key===other||seen.has(key))return false
     seen.add(key)
     return true
    }).slice(0,5)
    setSuggestions(remote.length?remote:localMatches)
   }catch(err){
    if(err.name!=='AbortError')setSuggestions(localMatches)
   }finally{
    if(!ctrl.signal.aborted)setSearchingPlaces(false)
   }
  },250)

  return()=>{clearTimeout(timer);abortRef.current?.abort()}
 },[activeField,trip.from,trip.to])

 useEffect(()=>{
  if(!booking||booking.status!=='searching')return
  const t=setTimeout(()=>{
   const pool=DRIVERS[booking.rideId]||DRIVERS.bike
   const driver=pool[Math.floor(Math.random()*pool.length)]
   const otp=String(1000+Math.floor(Math.random()*9000))
   setBooking(b=>b&&b.status==='searching'?{...b,status:'assigned',driver,otp}:b)
  },1800)
  return()=>clearTimeout(t)
 },[booking])

 const swapLocations=()=>{
  setTrip(t=>({from:t.to,to:t.from}))
  setCoords(c=>({from:c.to,to:c.from}))
  setMapQuery(m=>({from:m.to,to:m.from}))
  setMsg('')
 }

 const selectSuggestion=(field,item)=>{
  setTrip(t=>({...t,[field]:item.label}))
  setCoords(c=>({...c,[field]:item.coords}))
  setMapQuery(m=>({...m,[field]:item.coords?`${item.coords.lat},${item.coords.lon}`:item.label}))
  setActiveField(null)
  setMsg('')
 }

 const continueToVehicles=e=>{
  e.preventDefault()
  const from=trip.from.trim(),to=trip.to.trim()
  if(!from||!to){setMsg('Enter both pickup and drop locations.');return}
  if(from.toLowerCase()===to.toLowerCase()){setMsg('Pickup and drop must be different.');return}
  setMsg('')
  setActiveField(null)
  setMapQuery({
   from:coords.from?`${coords.from.lat},${coords.from.lon}`:from,
   to:coords.to?`${coords.to.lat},${coords.to.lon}`:to
  })
  setStep('select')
 }

 const openCheckout=()=>{
  if(!user){setAuthOpen(true);return}
  const from=trip.from.trim(),to=trip.to.trim()
  const dist=estimateKm(from,to,coords)
  setCheckout({
   from,
   to,
   rideId:r.id,
   ride:r.name,
   fare:calcFare(r,dist),
   km:dist,
   eta:r.etaMin,
   baseFare:r.baseFare,
   travelMin,
   icon:r.icon
  })
  onCheckoutChange(true)
 }

 const confirmBooking=payment=>{
  const confirmed={...checkout,id:`VG${Math.random().toString(36).slice(2,8).toUpperCase()}`,status:'searching',payment}
  setPaymentMethod(payment.method)
  setBooking(confirmed)
  return confirmed
 }

 const closeCheckout=()=>{
  setCheckout(null)
  onCheckoutChange(false)
  window.scrollTo({top:0,behavior:'instant'})
 }

 const useCurrentLocation=()=>{
  if(!navigator.geolocation){setMsg('Location is not available in this browser. Enter your pickup address instead.');return}
  setLocating(true);setMsg('')
  navigator.geolocation.getCurrentPosition(async({coords:pos})=>{
   const point={lat:pos.latitude,lon:pos.longitude}
   let label=`${pos.latitude.toFixed(5)}, ${pos.longitude.toFixed(5)}`
   try{
    const res=await fetch(`https://photon.komoot.io/reverse?lat=${pos.latitude}&lon=${pos.longitude}&lang=en`)
    if(res.ok){
     const data=await res.json()
     if(data.features?.[0])label=formatPhotonPlace(data.features[0]).label
    }
   }catch{}
   setTrip(t=>({...t,from:label}))
   setCoords(c=>({...c,from:point}))
   setMapQuery(m=>({...m,from:`${point.lat},${point.lon}`}))
   setActiveField(null)
   setLocating(false)
  },()=>{
   setMsg('Could not get your location. Check browser permission or enter it manually.');
   setLocating(false)
  },{enableHighAccuracy:true,timeout:10000})
 }

 const RideIcon=booking?.icon||r.icon
 const mapSrc=mapQuery.from&&mapQuery.to
  ?`https://maps.google.com/maps?saddr=${encodeURIComponent(mapQuery.from)}&daddr=${encodeURIComponent(mapQuery.to)}&output=embed`
  :`https://maps.google.com/maps?q=${encodeURIComponent(mapQuery.from||mapQuery.to||'Bengaluru, India')}&z=${mapQuery.from||mapQuery.to?14:12}&output=embed`

 if(checkout&&user)return <Deferred label="Loading checkout…"><Checkout trip={checkout} initialPayment={paymentMethod} onBack={method=>{setPaymentMethod(method);closeCheckout()}} onConfirm={confirmBooking} onViewRide={closeCheckout}/></Deferred>

 return <section id="home" className="relative overflow-hidden">
  <div className="wrap relative grid gap-8 py-8 lg:grid-cols-2 lg:py-14">
   <div>
    {step==='route'?<>
     <h1 className="mb-6 text-4xl font-extrabold leading-[1.05] tracking-tighter md:text-6xl">Request a ride</h1>
     <form onSubmit={continueToVehicles} className="rounded-xl border border-ink/10 bg-white p-4 shadow-xl">
      <div className="relative space-y-2">
       <div className="relative">
        <label className="flex items-center gap-3 rounded-lg bg-paper px-4">
         <MapPin aria-hidden="true" size={18} className="shrink-0 text-yellow-900"/>
         <span className="sr-only">Pickup location</span>
         <input id="pickup-location" autoComplete="off" value={trip.from} onFocus={()=>setActiveField('from')} onBlur={()=>setActiveField(f=>f==='from'?null:f)} onChange={e=>{setTrip({...trip,from:e.target.value});setCoords(c=>({...c,from:null}));setActiveField('from');setMsg('')}} onKeyDown={e=>e.key==='Escape'&&setActiveField(null)} placeholder="Enter pickup location" className="h-16 min-w-0 w-full bg-transparent py-5 text-base outline-none sm:text-lg"/>
         <button type="button" onClick={useCurrentLocation} disabled={locating} aria-label="Use my current location" title="Use my current location" className="shrink-0 rounded-md p-1 text-yellow-900 hover:bg-yellow-400/20 disabled:opacity-60">{locating?<LoaderCircle size={18} className="animate-spin"/>:<LocateFixed size={18}/>}</button>
        </label>
        {activeField==='from'&&<ul role="listbox" aria-label="Pickup suggestions" className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-xl">
         <li><button type="button" onMouseDown={e=>{e.preventDefault();setActiveField(null);setMapPickerField('from')}} className="flex w-full items-center gap-2.5 bg-paper/70 px-3.5 py-2.5 text-left text-sm font-bold text-yellow-900 hover:bg-yellow-400/40"><MapPin size={16} className="shrink-0"/>Set location on map</button></li>
         {searchingPlaces&&<li className="flex items-center gap-2 border-t border-ink/5 px-3.5 py-2.5 text-xs font-semibold text-ink/60"><LoaderCircle size={14} className="animate-spin text-yellow-900"/>Searching locations...</li>}
         {suggestions.map(item=><li key={item.id}><button type="button" onMouseDown={e=>{e.preventDefault();selectSuggestion('from',item)}} className="flex w-full items-start gap-2.5 border-t border-ink/5 px-3.5 py-2.5 text-left hover:bg-paper"><MapPin size={16} className="mt-0.5 shrink-0 text-yellow-900"/><span className="min-w-0"><span className="block truncate text-sm font-semibold text-ink">{item.title}</span><span className="block truncate text-xs text-ink/60">{item.subtitle}</span></span></button></li>)}
        </ul>}
       </div>
       <button type="button" onClick={swapLocations} aria-label="Swap pickup and drop locations" title="Swap locations" className="absolute right-12 top-1/2 z-10 -translate-y-1/2 rounded-full border border-ink/10 bg-white p-1.5 text-ink shadow-sm transition hover:bg-yellow-400"><ArrowUpDown size={14}/></button>
       <div className="relative">
        <label className="flex items-center gap-3 rounded-lg bg-paper px-4">
         <MapPin aria-hidden="true" size={18} className="shrink-0 text-ink"/>
         <span className="sr-only">Drop location</span>
         <input id="drop-location" autoComplete="off" value={trip.to} onFocus={()=>setActiveField('to')} onBlur={()=>setActiveField(f=>f==='to'?null:f)} onChange={e=>{setTrip({...trip,to:e.target.value});setCoords(c=>({...c,to:null}));setActiveField('to');setMsg('')}} onKeyDown={e=>e.key==='Escape'&&setActiveField(null)} placeholder="Enter drop location" className="h-16 min-w-0 w-full bg-transparent py-5 text-base outline-none sm:text-lg"/>
        </label>
        {activeField==='to'&&<ul role="listbox" aria-label="Drop suggestions" className="absolute left-0 right-0 top-full z-20 mt-1 overflow-hidden rounded-lg border border-ink/10 bg-white shadow-xl">
         <li><button type="button" onMouseDown={e=>{e.preventDefault();setActiveField(null);setMapPickerField('to')}} className="flex w-full items-center gap-2.5 bg-paper/70 px-3.5 py-2.5 text-left text-sm font-bold text-yellow-900 hover:bg-yellow-400/40"><MapPin size={16} className="shrink-0"/>Set location on map</button></li>
         {searchingPlaces&&<li className="flex items-center gap-2 border-t border-ink/5 px-3.5 py-2.5 text-xs font-semibold text-ink/60"><LoaderCircle size={14} className="animate-spin text-yellow-900"/>Searching locations...</li>}
         {suggestions.map(item=><li key={item.id}><button type="button" onMouseDown={e=>{e.preventDefault();selectSuggestion('to',item)}} className="flex w-full items-start gap-2.5 border-t border-ink/5 px-3.5 py-2.5 text-left hover:bg-paper"><MapPin size={16} className="mt-0.5 shrink-0 text-ink"/><span className="min-w-0"><span className="block truncate text-sm font-semibold text-ink">{item.title}</span><span className="block truncate text-xs text-ink/60">{item.subtitle}</span></span></button></li>)}
        </ul>}
       </div>
      </div>
      <button className="btn mt-4 w-full bg-ink text-white">See prices</button>
      {msg&&<p aria-live="polite" className="mt-2 text-sm font-semibold text-yellow-900">{msg}</p>}
     </form>
    </>:<div>
     <div className="mb-4 flex items-center justify-between gap-3">
      <button type="button" onClick={()=>{setStep('route');setBooking(null)}} className="inline-flex items-center gap-1.5 rounded-lg border border-ink/15 bg-white px-3 py-1.5 text-sm font-bold hover:bg-paper"><ArrowLeft size={16}/>Edit route</button>
      {km&&<span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/70"><Clock size={14} className="text-yellow-900"/>~{km} km · {travelMin} min</span>}
     </div>
     <h1 className="mb-2 text-3xl font-extrabold tracking-tight md:text-4xl">Choose a ride</h1>
     <p className="mb-4 truncate text-sm text-ink/65">{trip.from} → {trip.to}</p>
     <div className="space-y-2.5 rounded-xl border border-ink/10 bg-white p-3 shadow-xl">
      {RIDES.map(({id,name,icon:I,baseFare,perKm,etaMin,text})=>{
       const selected=ride===id
       const price=Math.round(baseFare+(km||3)*perKm)
       return <button type="button" key={id} onClick={()=>setRide(id)} aria-pressed={selected} className={`flex w-full items-center gap-3.5 rounded-xl border-2 p-3.5 text-left transition ${selected?'border-yellow-500 bg-yellow-400/20':'border-transparent bg-paper/60 hover:border-ink/15'}`}>
        <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${selected?'bg-yellow-400 text-ink':'bg-white text-ink'}`}><I size={24}/></span>
        <span className="min-w-0 flex-1">
         <span className="flex items-center gap-2"><span className="font-extrabold text-ink">{name}</span><span className="text-xs font-semibold text-yellow-900">{etaMin} min away</span></span>
         <span className="block truncate text-xs text-ink/65">{text}</span>
        </span>
        <span className="shrink-0 text-right font-extrabold text-ink">₹{price}</span>
       </button>
      })}
      <div className="border-t border-ink/10 pt-4"><PaymentOptions value={paymentMethod} onChange={setPaymentMethod}/></div>
      <button type="button" onClick={openCheckout} disabled={!!booking&&booking.status!=='completed'} className="btn mt-2 w-full btn-primary text-ink disabled:opacity-60">Book {r.name}</button>
      <p className="text-center text-xs text-ink/55">{user?'Review your trip and payment at checkout.':'Log in or sign up to book your ride.'}</p>
     </div>
    </div>}
   </div>
   <div className="flex items-start lg:items-center">
    <div className="w-full rounded-xl border border-ink/10 bg-white p-5 shadow-xl">
     {!booking?<>
      <div className="flex items-center gap-3">
       <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-yellow-400"><Navigation size={21}/></span>
       <div>
        <p className="font-bold">Transparent fares, instant pickup</p>
        <p className="text-sm text-ink/65">Enter pickup and drop to see your fare estimate and match with a nearby rider.</p>
       </div>
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-ink/60">
       <span className="h-2 w-2 rounded-full bg-yellow-400"/>Choose ride
       <span className="h-px flex-1 bg-ink/15"/><span className="h-2 w-2 rounded-full bg-ink/20"/>Match rider
       <span className="h-px flex-1 bg-ink/15"/><span className="h-2 w-2 rounded-full bg-ink/20"/>Share OTP
      </div>
     </>:<div aria-live="polite">
      <div className="mb-3 flex items-start justify-between gap-2">
       <div>
        <div className="flex items-center gap-1.5">
         <p className="text-xs font-bold uppercase tracking-wide text-yellow-900">Booking #{booking.id}</p>
         <button type="button" onClick={()=>setShowRouteMap(true)} aria-label="View route on map" title="View route on map" className="inline-flex items-center justify-center rounded-md bg-yellow-400/20 p-1 text-yellow-900 transition hover:bg-yellow-400 hover:text-ink"><Map size={14}/></button>
        </div>
        <h2 className="mt-0.5 text-lg font-extrabold">{booking.status==='searching'?'Finding your rider...':booking.status==='assigned'?`Arriving in ${booking.eta} min`:'Trip completed'}</h2>
       </div>
       <button type="button" onClick={()=>{setBooking(null);setShowRouteMap(false)}} aria-label="Close booking panel" className="rounded-full p-1 hover:bg-paper"><X size={18}/></button>
      </div>
      {booking.payment&&<p className="mb-3 rounded-lg bg-yellow-400/20 p-3 text-xs font-semibold text-yellow-900">{PAYMENT_METHODS.find(method=>method.id===booking.payment.method).label} · {booking.payment.status==='cash-due'?`${formatMoney(booking.fare)} due after trip`:'Payment complete'}</p>}
      <ol className="mb-3 grid grid-cols-3 gap-2 text-center text-xs font-semibold">
       <li className="rounded-lg bg-yellow-400/60 p-2"><Check size={15} className="mx-auto mb-1"/>Confirmed</li>
       <li className={`rounded-lg p-2 ${booking.status==='searching'?'bg-yellow-400/20 text-yellow-900':'bg-yellow-400/60'}`}>{booking.status==='searching'?<LoaderCircle size={15} className="mx-auto mb-1 animate-spin"/>:<Check size={15} className="mx-auto mb-1"/>}{booking.status==='searching'?'Matching':'Rider matched'}</li>
       <li className={`rounded-lg p-2 ${booking.status==='completed'?'bg-yellow-400/60':booking.status==='assigned'?'bg-yellow-400/20 text-yellow-900':'bg-paper text-ink/50'}`}>{booking.status==='completed'?<Check size={15} className="mx-auto mb-1"/>:<RideIcon size={15} className="mx-auto mb-1"/>}{booking.status==='completed'?'Completed':'Pickup'}</li>
      </ol>
      {booking.status==='searching'&&<div className="rounded-lg bg-paper p-3">
       <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white"><RideIcon size={21}/></span>
        <div className="min-w-0 flex-1">
         <p className="font-bold">Contacting nearby partners</p>
         <p className="text-sm text-ink/65">{booking.ride} · {booking.km} km · Est. ₹{booking.fare}</p>
        </div>
       </div>
       <div className="mt-3 border-t border-ink/10 pt-2.5 text-sm">
        <p className="truncate"><span className="font-semibold">Pickup:</span> {booking.from}</p>
        <p className="mt-1 truncate"><span className="font-semibold">Drop:</span> {booking.to}</p>
       </div>
      </div>}
      {booking.status==='assigned'&&<div className="rounded-lg bg-paper p-3">
       <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
         <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-yellow-400 font-extrabold text-ink">{booking.driver.name[0]}</span>
         <div className="min-w-0">
          <p className="truncate font-bold">{booking.driver.name} <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-ink/75"><Star size={12} className="fill-brand text-ink"/>{booking.driver.rating}</span></p>
          <p className="truncate text-xs text-ink/65">{booking.driver.vehicle} · {booking.driver.plate}</p>
         </div>
        </div>
        <div className="shrink-0 rounded-lg bg-ink px-2.5 py-1.5 text-center text-white">
         <span className="block text-[10px] uppercase tracking-wider text-yellow-400">OTP</span>
         <span className="text-sm font-extrabold tracking-widest">{booking.otp}</span>
        </div>
       </div>
       <div className="mt-3 flex items-center justify-between border-t border-ink/10 pt-2.5 text-xs font-semibold text-ink/75">
        <span className="inline-flex items-center gap-1"><ShieldCheck size={14} className="text-yellow-900"/>Share OTP at pickup</span>
        <span className="text-sm font-extrabold text-ink">₹{booking.fare}</span>
       </div>
       <div className="mt-3 flex gap-2">
        <button type="button" onClick={()=>setBooking(b=>({...b,status:'completed'}))} className="btn flex-1 btn-primary py-2 text-xs">Complete Trip</button>
        <button type="button" onClick={()=>setBooking(null)} className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-xs font-bold hover:bg-ink/5">Cancel</button>
       </div>
      </div>}
      {booking.status==='completed'&&<div className="rounded-lg bg-paper p-3">
       <p className="font-bold">You arrived safely!</p>
       <p className="mt-1 text-sm text-ink/70">{booking.ride} with {booking.driver.name} · {formatMoney(booking.fare)}</p>
       <p className="mt-1 text-xs text-ink/60">{booking.payment?.status==='cash-due'?'Please pay your driver in cash.':'Payment complete. Thank you for riding with Bykse.'}</p>
       <button type="button" onClick={()=>setBooking(null)} className="btn mt-3 w-full bg-ink py-2 text-xs text-white">Book Another Ride</button>
      </div>}
     </div>}
    </div>
   </div>
  </div>
  {authOpen&&<AuthModal initialMode="login" onClose={()=>{setAuthOpen(false);setResumeCheckout(false)}} onSuccess={()=>{setAuthOpen(false);setResumeCheckout(true)}}/>}
  {mapPickerField&&<Deferred label="Loading map…" onClose={()=>setMapPickerField(null)}><MapPicker field={mapPickerField} initialCoords={coords[mapPickerField]} onClose={()=>setMapPickerField(null)} onConfirm={(label,point)=>{
   setTrip(t=>({...t,[mapPickerField]:label}))
   setCoords(c=>({...c,[mapPickerField]:point}))
   setMapQuery(m=>({...m,[mapPickerField]:`${point.lat},${point.lon}`}))
   setMapPickerField(null)
   setMsg('')
  }}/></Deferred>}
  {showRouteMap&&booking&&<div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-label="Booking route map">
   <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
    <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3.5">
     <div className="min-w-0">
      <p className="text-xs font-bold uppercase tracking-wide text-yellow-900">Booking #{booking.id}</p>
      <p className="truncate text-sm font-bold text-ink">{booking.from} → {booking.to}</p>
     </div>
     <button type="button" onClick={()=>setShowRouteMap(false)} aria-label="Close map popup" className="rounded-full p-1.5 hover:bg-paper"><X size={18}/></button>
    </div>
    <iframe title={`Route map for booking ${booking.id}`} src={mapSrc} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border-0 sm:h-96"/>
   </div>
  </div>}
 </section>
}
