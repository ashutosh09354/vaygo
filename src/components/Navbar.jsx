import {useState,useEffect} from 'react'
import {Menu,X,LogOut,UserRound} from 'lucide-react'
import {LINKS} from '../data'
import {useAuth} from '../auth/AuthContext'
import AuthModal from './LazyAuthModal'
import Logo from './Logo'
export default function Navbar(){
 const [open,setOpen]=useState(false),[scrolled,setScrolled]=useState(false)
 const [authMode,setAuthMode]=useState(null)
 const {user,logout}=useAuth()
 const openAuth=mode=>{setOpen(false);setAuthMode(mode)}
 const accountControls=user?<><span className="flex min-w-0 items-center gap-2 text-sm font-semibold" title={user.email}><UserRound size={18} className="shrink-0 text-yellow-900"/><span className="max-w-28 truncate">{user.name}</span></span><button type="button" onClick={()=>{logout();setOpen(false)}} className="flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm font-bold hover:text-yellow-900"><LogOut size={16}/>Log out</button></>:<><button type="button" onClick={()=>openAuth('login')} className="rounded-lg px-2 py-2 text-sm font-bold hover:text-yellow-900">Log in</button><button type="button" onClick={()=>openAuth('signup')} className="btn btn-primary text-sm">Sign up</button></>
 useEffect(()=>{const f=()=>setScrolled(window.scrollY>10);f();window.addEventListener('scroll',f);return()=>window.removeEventListener('scroll',f)},[])
 const links=LINKS.map(([l,id])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)} className="py-2 font-semibold hover:text-yellow-900">{l}</a>)
 return <><header className={`sticky top-0 z-50 transition ${scrolled||open?'bg-white/90 backdrop-blur shadow-sm':'bg-white'}`}>
  <div className="wrap flex h-[72px] items-center justify-between"><Logo header/>
   <nav className="hidden gap-5 text-sm lg:flex">{links}</nav>
   <div className="hidden items-center gap-2 lg:flex">{accountControls}<a href="#home" className="btn bg-ink text-sm text-white">Book a Ride</a></div>
   <button className="p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  {open&&<nav className="wrap flex flex-col pb-5 lg:hidden">{links}<div className="my-3 flex flex-wrap items-center gap-3 border-t border-ink/10 pt-4">{accountControls}</div><a href="#home" onClick={()=>setOpen(false)} className="btn mt-2 bg-ink text-white">Book a Ride</a></nav>}
 </header>{authMode&&<AuthModal initialMode={authMode} onClose={()=>setAuthMode(null)}/>}</>
}
