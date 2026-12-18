import {useState} from 'react'
import {Navigation} from 'lucide-react'
export default function Photo(props){
 return <PhotoImage key={props.src} {...props}/>
}
function PhotoImage({src,srcSet,webpSrcSet,sizes,width,height,alt,className='',eager=false}){
 const [bad,setBad]=useState(false)
 return bad
  ? <div role="img" aria-label={alt} className={`grid place-content-center bg-gradient-to-br from-yellow-400/15 via-paper to-yellow-400/30 ${className}`}><Navigation size={32} className="text-yellow-900/40"/></div>
  : <picture className={`block overflow-hidden ${className}`}>
     {webpSrcSet&&<source type="image/webp" srcSet={webpSrcSet} sizes={sizes}/>}
     <img src={src} srcSet={srcSet} sizes={sizes} width={width} height={height} alt={alt} loading={eager?'eager':'lazy'} decoding="async" onError={()=>setBad(true)} className={`h-full w-full ${className.includes('object-contain')?'object-contain':'object-cover'}`}/>
    </picture>
}
