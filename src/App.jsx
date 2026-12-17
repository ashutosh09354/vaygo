import {useEffect,useState} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import {Services,Why,Driver,Reviews} from './components/Sections'
import Footer from './components/Footer'
import PrivacyCenter from './components/PrivacyCenter'
import Careers from './components/Careers'
export default function App(){const [ride,setRide]=useState('bike'),[checkoutOpen,setCheckoutOpen]=useState(false)
 const [hash,setHash]=useState(()=>window.location.hash)
 const privacyOpen=hash==='#privacy-center'||hash.startsWith('#privacy-center/')
 const careersOpen=hash==='#careers'||hash.startsWith('#careers/')
 useEffect(()=>{if(privacyOpen||careersOpen)setCheckoutOpen(false)},[privacyOpen,careersOpen])
 useEffect(()=>{const sync=()=>setHash(window.location.hash);window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[])
 useEffect(()=>{
  if(privacyOpen)return
  if(careersOpen){
   const frame=requestAnimationFrame(()=>document.getElementById(hash==='#careers/roles'?'career-roles':'careers-page')?.scrollIntoView({block:'start',behavior:'instant'}))
   return()=>cancelAnimationFrame(frame)
  }
  const frame=requestAnimationFrame(()=>document.getElementById(hash.slice(1)||'home')?.scrollIntoView({block:'start',behavior:'instant'}))
  return()=>cancelAnimationFrame(frame)
 },[hash,privacyOpen,careersOpen])
 return <><Navbar/><main>{privacyOpen?<PrivacyCenter activePolicy={hash.split('/')[1]}/>:careersOpen?<Careers/>:<><Hero ride={ride} setRide={setRide} onCheckoutChange={setCheckoutOpen}/>{!checkoutOpen&&<><Services setRide={setRide}/><Why/><Driver/><Reviews/></>}</>}</main><Footer/></>}
