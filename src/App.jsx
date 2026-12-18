import {lazy,useEffect,useState} from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import Deferred from './components/Deferred'
const PrivacyCenter=lazy(()=>import('./pages/PrivacyCenter'))
const Careers=lazy(()=>import('./pages/Careers'))
export default function App(){const [ride,setRide]=useState('bike')
 const [hash,setHash]=useState(()=>window.location.hash)
 const privacyOpen=hash==='#privacy-center'||hash.startsWith('#privacy-center/')
 const careersOpen=hash==='#careers'||hash.startsWith('#careers/')
 useEffect(()=>{const sync=()=>setHash(window.location.hash);window.addEventListener('hashchange',sync);return()=>window.removeEventListener('hashchange',sync)},[])
 useEffect(()=>{
  if(privacyOpen||careersOpen)return
  const frame=requestAnimationFrame(()=>document.getElementById(hash.slice(1)||'home')?.scrollIntoView({block:'start',behavior:'instant'}))
  return()=>cancelAnimationFrame(frame)
 },[hash,privacyOpen,careersOpen])
 return <><Navbar/><main>{privacyOpen?<Deferred key="privacy"><PrivacyCenter activePolicy={hash.split('/')[1]}/></Deferred>:careersOpen?<Deferred key="careers"><Careers showRoles={hash==='#careers/roles'}/></Deferred>:<Home ride={ride} setRide={setRide}/>}</main><Footer/></>}
