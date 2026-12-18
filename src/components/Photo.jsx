import {useState} from 'react'
import {Navigation} from 'lucide-react'
export default function Photo({src,alt,className='',eager}){
 const [bad,setBad]=useState(false)
 return bad
  ? <div role="img" aria-label={alt} className={`grid place-content-center bg-gradient-to-br from-yellow-400/15 via-paper to-yellow-400/30 ${className}`}><Navigation size={32} className="text-yellow-900/40"/></div>
  : <img src={src} alt={alt} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setBad(true)} className={`${className.includes('object-')?'':'object-cover '}${className}`}/>
}
