import {useState} from 'react'
import {IndianRupee,Zap,BadgeCheck,ShieldCheck,MousePointerClick,ReceiptText,Check,Star,X} from 'lucide-react'
import {RIDES,REVIEWS} from '../data'
import Photo from './Photo'
import {images} from '../assets/images'
export function Services({setRide}){return <section id="services" className="wrap py-16">
 <h2 className="h2 mb-8">What we offer</h2>
 <div className="grid gap-5 md:grid-cols-3">{RIDES.map(r=><article key={r.id} className="group border-b-4 border-ink pb-4 hover:border-yellow-500">
  <Photo {...r.img} sizes="(min-width: 1152px) 358px, (min-width: 768px) calc((100vw - 80px) / 3), calc(100vw - 40px)" alt={r.name} className={`h-56 w-full rounded-lg ${r.imgClass||''}`}/>
  <h3 className="mt-4 flex items-center gap-2 text-2xl font-extrabold"><r.icon className="text-yellow-900"/>{r.name}</h3><p className="text-ink/70">{r.text}</p>
  <a href="#home" onClick={()=>setRide(r.id)} className="mt-2 inline-block font-bold text-yellow-900 underline-offset-4 group-hover:underline">Book {r.name}</a></article>)}</div></section>}
export function Why(){const items=[[IndianRupee,'Affordable fares','Options for every budget.'],[Zap,'Quick pickups','Matched with partners near you.'],[BadgeCheck,'Verified driver partners','Documents checked before onboarding.'],[ShieldCheck,'Safe and reliable rides','Trip details you can share with family.'],[MousePointerClick,'Easy booking','Pickup, drop, ride type. Done.'],[ReceiptText,'Transparent pricing','See the estimate before you confirm.']]
 return <section id="about" className="wrap grid gap-10 py-16 lg:grid-cols-5">
  <div className="rounded-xl bg-yellow-400 p-8 text-ink lg:col-span-2"><h2 className="h2">Made for the daily commute</h2><p className="mt-4 text-ink/85">The office run, the last mile from the metro, the late train home.</p></div>
  <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-3">{items.map(([I,t,d])=><li key={t} className="flex gap-4 border-b border-ink/15 py-5"><I className="shrink-0 text-yellow-900"/><div><h3 className="font-extrabold">{t}</h3><p className="text-sm text-ink/70">{d}</p></div></li>)}</ul></section>}
export function Driver(){
 const [open,setOpen]=useState(false)
 const [form,setForm]=useState({name:'',phone:'',city:'Bengaluru',vehicle:'Bike'})
 const [err,setErr]=useState('')
 const [refId,setRefId]=useState('')
 const submit=e=>{
  e.preventDefault()
  const name=form.name.trim(),phone=form.phone.replace(/\D/g,'')
  if(name.length<2){setErr('Enter your full name.');return}
  if(phone.length<10){setErr('Enter a valid 10-digit mobile number.');return}
  setErr('')
  setRefId(`VP${Math.random().toString(36).slice(2,7).toUpperCase()}`)
 }
 return <section id="drive" className="grid bg-yellow-400 lg:grid-cols-2">
  <div className="relative h-80 min-w-0 lg:h-auto">
   <Photo {...images.driver} sizes="(min-width: 1024px) 50vw, 100vw" alt="Bike, auto, and cab driver partners beside their vehicles" className="absolute inset-0 h-full w-full"/>
  </div>
  <div className="px-5 py-14 lg:px-14"><h2 className="h2">Your Vehicle. Your Earnings. Your Freedom.</h2><p className="my-4">For bike, auto and cab drivers.</p>
   <ul className="mb-6 space-y-2 font-semibold">{['Flexible working hours','Extra earning opportunities','Simple registration process'].map(t=><li key={t} className="flex gap-2"><Check/>{t}</li>)}</ul>
   {!open&&!refId&&<button type="button" onClick={()=>setOpen(true)} className="btn bg-ink text-white">Become a Partner</button>}
   {open&&!refId&&<form onSubmit={submit} className="mt-4 max-w-md rounded-xl bg-white p-5 text-ink shadow-xl">
    <div className="mb-3 flex items-center justify-between"><h3 className="text-lg font-extrabold">Partner Registration</h3><button type="button" onClick={()=>{setOpen(false);setErr('')}} aria-label="Close registration form" className="rounded-full p-1 hover:bg-paper"><X size={18}/></button></div>
    <div className="space-y-3">
     <input value={form.name} onChange={e=>setForm({...form,name:e.target.value})} placeholder="Full name" className="w-full rounded-lg bg-paper px-3.5 py-2.5 text-sm outline-none"/>
     <input type="tel" value={form.phone} onChange={e=>setForm({...form,phone:e.target.value})} placeholder="10-digit mobile number" className="w-full rounded-lg bg-paper px-3.5 py-2.5 text-sm outline-none"/>
     <div className="grid grid-cols-2 gap-2">
      <select aria-label="City" value={form.city} onChange={e=>setForm({...form,city:e.target.value})} className="rounded-lg bg-paper px-3 py-2.5 text-sm font-semibold outline-none">{['Bengaluru','Hyderabad','Pune','Chennai','Delhi NCR'].map(c=><option key={c}>{c}</option>)}</select>
      <select aria-label="Vehicle type" value={form.vehicle} onChange={e=>setForm({...form,vehicle:e.target.value})} className="rounded-lg bg-paper px-3 py-2.5 text-sm font-semibold outline-none">{['Bike','Auto','Cab'].map(v=><option key={v}>{v}</option>)}</select>
     </div>
    </div>
    {err&&<p className="mt-2 text-xs font-semibold text-yellow-900">{err}</p>}
    <button className="btn mt-4 w-full bg-ink text-white">Submit Application</button>
   </form>}
   {refId&&<div className="mt-4 max-w-md rounded-xl bg-white p-5 text-ink shadow-xl">
    <p className="text-xs font-bold uppercase tracking-wide text-yellow-900">Application received · {refId}</p>
    <h3 className="mt-1 text-lg font-extrabold">Welcome aboard, {form.name}!</h3>
    <p className="mt-1 text-sm text-ink/70">Our {form.city} onboarding team will contact you on {form.phone} within 24 hours to verify your {form.vehicle.toLowerCase()} documents.</p>
    <button type="button" onClick={()=>{setRefId('');setOpen(false);setForm({name:'',phone:'',city:'Bengaluru',vehicle:'Bike'})}} className="mt-3 text-sm font-bold text-yellow-900 underline underline-offset-4">Register another vehicle</button>
   </div>}
  </div></section>}
export function Reviews(){return <section className="wrap py-16"><h2 className="h2 mb-2">From our riders</h2><p className="mb-8 text-sm text-ink/60">Trusted by daily commuters across the city.</p>
 <div className="grid gap-5 md:grid-cols-3">{REVIEWS.map(([n,c,q],i)=><figure key={n} className={`rounded-xl border border-ink/10 p-6 ${i===1?'bg-yellow-400 text-ink':'bg-white'}`}><div className="flex gap-1" aria-label="5 stars">{[1,2,3,4,5].map(s=><Star key={s} size={16} fill="currentColor"/>)}</div><blockquote className="my-4 text-lg">{q}</blockquote><figcaption className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-full bg-yellow-400 font-extrabold text-ink">{n[0]}</span><span><b className="block">{n}</b>{c}</span></figcaption></figure>)}</div></section>}
