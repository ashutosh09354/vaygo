import {useEffect, useRef} from 'react'
import {ArrowLeft, ArrowUpRight, ShieldCheck} from 'lucide-react'
import {POLICIES} from '../policies'

export default function PrivacyCenter({activePolicy}) {
  const titleRef = useRef(null)

  useEffect(() => {
    const section = activePolicy && document.getElementById(`policy-${activePolicy}`)
    if (section) {
      section.focus({preventScroll: true})
      section.scrollIntoView({block: 'start', behavior: 'instant'})
    } else {
      window.scrollTo({top: 0, behavior: 'instant'})
      titleRef.current?.focus({preventScroll: true})
    }
  }, [activePolicy])

  return <div className="wrap py-8 md:py-14">
    <a href="#home" className="mb-7 inline-flex items-center gap-2 rounded-lg text-sm font-bold hover:text-yellow-900"><ArrowLeft size={17}/>Back to Bykse</a>
    <div className="rounded-2xl bg-paper p-6 sm:p-9">
      <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-yellow-400 text-ink"><ShieldCheck size={26} aria-hidden="true"/></span>
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-yellow-900">Your information. Your choices.</p>
      <h1 ref={titleRef} tabIndex={-1} className="text-4xl font-extrabold tracking-tight md:text-5xl">Privacy Center</h1>
      <p className="mt-4 max-w-2xl text-sm leading-relaxed text-ink/65 sm:text-base">Find all Bykse policies in one place. Learn how your account, location, trip information, and payment details are handled.</p>
    </div>
    <div className="mt-8 grid items-start gap-8 lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="rounded-xl border border-ink/10 bg-white p-4 lg:sticky lg:top-24">
        <h2 className="mb-3 px-2 text-sm font-extrabold">All policies</h2>
        <nav aria-label="Privacy Center policies" className="space-y-1">
          {POLICIES.map(policy => <a key={policy.id} href={`#privacy-center/${policy.id}`} aria-current={activePolicy === policy.id ? 'location' : undefined} className={`flex items-center justify-between gap-2 rounded-lg px-3 py-3 text-sm font-semibold transition ${activePolicy === policy.id ? 'bg-yellow-400/20 text-yellow-900' : 'hover:bg-paper hover:text-yellow-900'}`}>{policy.title}<ArrowUpRight size={15} className="shrink-0" aria-hidden="true"/></a>)}
        </nav>
      </aside>
      <div className="min-w-0 space-y-6">
        {POLICIES.map(policy => <section key={policy.id} id={`policy-${policy.id}`} tabIndex={-1} aria-labelledby={`policy-heading-${policy.id}`} className="scroll-mt-24 rounded-xl border border-ink/10 bg-white p-5 sm:p-7">
          <h2 id={`policy-heading-${policy.id}`} className="text-2xl font-extrabold tracking-tight">{policy.title}</h2>
          <p className="mt-2 border-b border-ink/10 pb-5 text-sm text-ink/60">{policy.summary}</p>
          <div className="mt-5 space-y-5">{policy.sections.map(([title, body]) => <div key={title}><h3 className="text-sm font-bold">{title}</h3><p className="mt-2 text-sm leading-relaxed text-ink/70">{body}</p></div>)}</div>
        </section>)}
        <section className="rounded-xl bg-yellow-400/20 p-6">
          <h2 className="text-lg font-extrabold">Questions about these policies?</h2>
          <p className="mt-2 text-sm text-ink/65">Contact Bykse at <a href="mailto:support@vaygo.in" className="font-bold text-yellow-900 underline underline-offset-4">support@vaygo.in</a>.</p>
        </section>
      </div>
    </div>
  </div>
}
