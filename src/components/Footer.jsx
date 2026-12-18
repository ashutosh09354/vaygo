import {BRAND} from '../data'
import Logo from './Logo'
export default function Footer(){
 const cols={'Quick links':[['Home','home'],['About Us','about'],['Book a Ride','home'],['Careers','careers'],['FAQs','faq']],'Services':[['Bike Taxi','services'],['Auto','services'],['Cab','services']],'Drive with us':[['Become a Partner','drive'],['Partner benefits','drive']]}
 return <footer id="contact" className="bg-ink py-12 text-white"><div className="wrap grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
  <div><Logo onDark/><p className="mt-3 text-white/70">Move your city, your way.</p></div>
  {Object.entries(cols).map(([h,l])=><nav key={h} aria-label={h}><h3 className="mb-3 font-bold text-lime">{h}</h3>{l.map(([t,id])=><a key={t} href={'#'+id} className="block py-1 hover:text-lime">{t}</a>)}</nav>)}
  <address className="not-italic"><h3 className="mb-3 font-bold text-lime">Contact</h3><a href="mailto:support@vaygo.in" className="hover:text-lime">support@bykse.in</a><p className="mt-1 text-white/80">Bengaluru, India</p></address></div>
  <div className="wrap mt-10 flex flex-wrap gap-5 text-sm text-white/60"><span>© {new Date().getFullYear()} {BRAND}. All rights reserved.</span><a href="#privacy-center" className="font-semibold hover:text-lime">Privacy Center</a><a href="#privacy-center/privacy-policy" className="hover:text-lime">Privacy Policy</a><a href="#privacy-center/terms" className="hover:text-lime">Terms & Conditions</a></div>
 </footer>
}
