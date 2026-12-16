import {useState} from 'react'
import {X} from 'lucide-react'
import {BRAND} from '../data'
import {Logo} from './Navbar'
const LEGAL={
 privacy:{title:'Privacy Policy',body:'VAYGO collects only the pickup, drop, and contact details needed to match you with a nearby driver partner and provide trip support. Location access is requested solely when you choose to auto-fill your pickup address.'},
 terms:{title:'Terms & Conditions',body:'Fares shown before booking are calculated from base fare and estimated route distance. Riders are requested to verify the 4-digit trip OTP with their assigned driver partner before starting the ride.'}
}
export default function Footer(){
 const [modal,setModal]=useState(null)
 const cols={'Quick links':[['Home','home'],['About Us','about'],['Book a Ride','home']],'Services':[['Bike Taxi','services'],['Auto','services'],['Cab','services']],'Drive with us':[['Become a Partner','drive'],['Partner benefits','drive']]}
 return <footer id="contact" className="bg-ink py-12 text-white"><div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
  <div><Logo/><p className="mt-3 text-white/70">Move your city, your way.</p></div>
  {Object.entries(cols).map(([h,l])=><nav key={h} aria-label={h}><h3 className="mb-3 font-bold text-lime">{h}</h3>{l.map(([t,id])=><a key={t} href={'#'+id} className="block py-1 hover:text-lime">{t}</a>)}</nav>)}
  <address className="not-italic"><h3 className="mb-3 font-bold text-lime">Contact</h3><a href="mailto:support@vaygo.in" className="hover:text-lime">support@vaygo.in</a><p className="mt-1 text-white/80">Bengaluru, India</p></address></div>
  <div className="wrap mt-10 flex flex-wrap gap-5 text-sm text-white/60"><span>© {new Date().getFullYear()} {BRAND}. All rights reserved.</span><button type="button" onClick={()=>setModal('privacy')} className="hover:text-lime">Privacy Policy</button><button type="button" onClick={()=>setModal('terms')} className="hover:text-lime">Terms & Conditions</button></div>
  {modal&&<div className="fixed inset-0 z-50 grid place-items-center bg-ink/70 p-4" role="dialog" aria-modal="true" aria-labelledby="legal-title">
   <div className="w-full max-w-md rounded-xl bg-white p-6 text-ink shadow-2xl">
    <div className="mb-3 flex items-center justify-between"><h3 id="legal-title" className="text-xl font-extrabold">{LEGAL[modal].title}</h3><button type="button" onClick={()=>setModal(null)} aria-label="Close" className="rounded-full p-1 hover:bg-paper"><X size={18}/></button></div>
    <p className="text-sm leading-relaxed text-ink/75">{LEGAL[modal].body}</p>
    <button type="button" onClick={()=>setModal(null)} className="btn mt-5 w-full bg-ink text-white">Close</button>
   </div>
  </div>}
 </footer>
}
