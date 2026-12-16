import {useState} from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import {Services,Why,Driver,Reviews} from './components/Sections'
import Footer from './components/Footer'
export default function App(){const [ride,setRide]=useState('bike'),[checkoutOpen,setCheckoutOpen]=useState(false)
 return <><Navbar/><main><Hero ride={ride} setRide={setRide} onCheckoutChange={setCheckoutOpen}/>{!checkoutOpen&&<><Services setRide={setRide}/><Why/><Driver/><Reviews/></>}</main><Footer/></>}
