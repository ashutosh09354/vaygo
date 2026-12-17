import {useState} from 'react'
import Hero from '../components/Hero'
import {Services, Why, Driver, Reviews} from '../components/Sections'
import FAQ from '../components/FAQ'

export default function Home({ride, setRide}) {
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  return <>
    <Hero ride={ride} setRide={setRide} onCheckoutChange={setCheckoutOpen}/>
    {!checkoutOpen && <><Services setRide={setRide}/><Why/><Driver/><Reviews/><FAQ/></>}
  </>
}
