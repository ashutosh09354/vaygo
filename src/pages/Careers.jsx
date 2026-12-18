import {useEffect, useRef, useState} from 'react'
import {ArrowLeft, ArrowRight, Code2, HeartHandshake, MapPin, Users, Zap} from 'lucide-react'

export const CAREER_ROLES = [
  {id: 'frontend', title: 'Frontend Developer', team: 'Engineering', icon: Code2, description: 'Create responsive, accessible experiences that make everyday travel easier.'},
  {id: 'backend', title: 'Backend Developer', team: 'Engineering', icon: Code2, description: 'Help build the services behind accounts, ride bookings, and payments.'},
  {id: 'operations', title: 'Operations Associate', team: 'Operations', icon: Users, description: 'Support driver partners and help improve the everyday ride experience.'},
  {id: 'support', title: 'Customer Support Specialist', team: 'Support', icon: HeartHandshake, description: 'Help riders and driver partners find clear, thoughtful answers.'},
]


export default function Careers({showRoles=false}) {
  const [team, setTeam] = useState('All teams')
  const headingRef = useRef(null)

  useEffect(() => {
    if(showRoles)document.getElementById('career-roles')?.scrollIntoView({block:'start',behavior:'instant'})
    else window.scrollTo({top: 0, behavior: 'instant'})
    headingRef.current?.focus({preventScroll: true})
  }, [showRoles])

  return <div id="careers-page" className="wrap scroll-mt-24 py-5 md:py-7">
    <a href="#home" className="mb-3 inline-flex items-center gap-2 rounded-lg px-1 py-2 text-sm font-bold hover:text-yellow-900"><ArrowLeft size={20}/>Back to Bykse</a>
    <section className="grid gap-3 pb-6 pt-2 md:grid-cols-3" aria-label="Working together">
      {[[Zap, 'Build with purpose', 'Work on experiences that help people get where they need to go.'], [Users, 'Create together', 'Connect ideas across technology, operations, and rider support.'], [HeartHandshake, 'Put people first', 'Bring empathy to the way riders and driver partners experience travel.']].map(([Icon, title, description]) => <article key={title} className="rounded-xl border border-yellow-500/20 bg-paper p-4 shadow-sm"><div className="flex items-center gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-yellow-400/20"><Icon size={21} className="text-yellow-900" aria-hidden="true"/></span><h2 className="text-base font-extrabold leading-snug">{title}</h2></div><p className="mt-2 text-sm leading-relaxed text-ink/85">{description}</p></article>)}
    </section>
    <section id="career-roles" className="scroll-mt-24">
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div><h1 ref={headingRef} tabIndex={-1} className="text-2xl font-extrabold leading-tight tracking-tight sm:text-3xl">Find your next opportunity</h1><p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/85">Choose a career interest. Our team can confirm current role availability.</p></div>
        <label className="flex flex-wrap items-center gap-2 text-sm font-bold">Filter by team<select value={team} onChange={event => setTeam(event.target.value)} className="min-h-11 rounded-lg border border-ink/25 bg-white px-3 py-2 font-semibold">{['All teams', 'Engineering', 'Operations', 'Support'].map(value => <option key={value}>{value}</option>)}</select></label>
      </div>
      <p className="sr-only" role="status">{CAREER_ROLES.filter(role => team === 'All teams' || role.team === team).length} career interests shown</p>
      <div className="grid gap-4 md:grid-cols-2">{CAREER_ROLES.filter(role => team === 'All teams' || role.team === team).map(role => <article key={role.id} className="flex flex-col rounded-xl border border-ink/20 bg-white p-4 shadow-sm transition hover:border-yellow-500/50 hover:shadow-md sm:p-5">
        <div className="flex items-center gap-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-yellow-400/20 text-yellow-900"><role.icon size={22} aria-hidden="true"/></span><div className="min-w-0"><p className="text-sm font-bold text-yellow-900">{role.team}</p><h3 className="mt-0.5 text-lg font-extrabold leading-snug">{role.title}</h3></div></div>
        <p className="mb-3 mt-3 text-sm leading-relaxed text-ink/85">{role.description}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-ink/10 pt-3"><span className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink/85"><MapPin size={17}/>Bengaluru</span><a href={`mailto:support@vaygo.in?subject=${encodeURIComponent(`Career application: ${role.title}`)}`} className="btn btn-primary px-4 py-2 text-sm text-ink" aria-label={`Apply for ${role.title} by email`}>Apply<ArrowRight size={18}/></a></div>
      </article>)}</div>
    </section>
    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-ink/20 bg-paper p-4 sm:p-5"><div><h2 className="text-lg font-extrabold">Want to drive with Bykse?</h2><p className="mt-1 text-sm leading-relaxed text-ink/85">Explore our driver partner registration instead.</p></div><a href="#drive" className="btn bg-ink px-4 py-2 text-sm text-white">Become a partner<ArrowRight size={18}/></a></div>
  </div>
}
