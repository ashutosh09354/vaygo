import {useEffect,useState} from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import PrivacyCenter from './pages/PrivacyCenter'
import Careers from './pages/Careers'
export default function App(){const [ride,setRide]=useState('bike')
 const [hash,setHash]=useState(()=>window.location.hash)
 const privacyOpen=hash==='#privacy-center'||hash.startsWith('#privacy-center/')
 const careersOpen=hash==='#careers'||hash.startsWith('#careers/')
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
 return <><Navbar/><main>{privacyOpen?<PrivacyCenter activePolicy={hash.split('/')[1]}/>:careersOpen?<Careers/>:<Home ride={ride} setRide={setRide}/>}</main><Footer/></>}
