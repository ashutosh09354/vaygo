import {useEffect, useRef, useState} from 'react'
import {ArrowLeft, ArrowRight, Banknote, Check, CheckCircle2, Clock, LoaderCircle, MapPin, Navigation, ReceiptText} from 'lucide-react'
import PaymentOptions, {formatMoney, PAYMENT_METHODS} from '../components/PaymentOptions'
import CardDetails from '../components/CardDetails'
import CardOtp from '../components/CardOtp'
import {emptyCard, validateCard} from '../card'

export default function Checkout({trip, initialPayment, onBack, onConfirm, onViewRide}) {
  const [method, setMethod] = useState(initialPayment)
  const [upi, setUpi] = useState('')
  const [card, setCard] = useState(emptyCard)
  const [invalidCardField, setInvalidCardField] = useState(null)
  const [error, setError] = useState('')
  const [processing, setProcessing] = useState(false)
  const [receipt, setReceipt] = useState(null)
  const [verifyingCard, setVerifyingCard] = useState(false)
  const pendingRef = useRef(false)
  const timerRef = useRef(null)
  const headingRef = useRef(null)
  const cash = method === 'cash'

  useEffect(() => {
    headingRef.current?.focus()
    window.scrollTo({top: 0, behavior: 'instant'})
    return () => clearTimeout(timerRef.current)
  }, [])

  useEffect(() => {
    if (receipt || (processing && !cash)) {
      headingRef.current?.focus()
      window.scrollTo({top: 0, behavior: 'instant'})
    }
  }, [receipt, processing, cash])

  function submit(event) {
    event.preventDefault()
    if (pendingRef.current) return
    if (method === 'card') {
      const cardError = validateCard(card)
      if (cardError) {
        setError(cardError.message)
        setInvalidCardField(cardError.field)
        document.getElementById(`card-${cardError.field}`)?.focus()
        return
      }
      setError('')
      setVerifyingCard(true)
      return
    }
    if (method === 'upi' && !/^[a-zA-Z0-9._-]{2,}@[a-zA-Z][a-zA-Z0-9.-]{1,}$/.test(upi.trim())) {
      setError('Enter a valid UPI ID, such as name@bank.')
      return
    }
    startPayment()
  }

  function startPayment() {
    if (pendingRef.current) return
    pendingRef.current = true
    setVerifyingCard(false)
    setProcessing(true)
    setError('')
    setCard(emptyCard())
    setUpi('')
    timerRef.current = setTimeout(() => {
      const payment = {method, status: cash ? 'cash-due' : 'demo-paid'}
      const confirmed = onConfirm(payment)
      setReceipt({...confirmed, payment})
      setProcessing(false)
    }, cash ? 1000 : 4000)
  }

  if (verifyingCard) return <CardOtp lastFour={card.number.replace(/\s/g, '').slice(-4)} amount={trip.fare} onVerify={startPayment} onBack={()=>{setVerifyingCard(false);setCard(previous=>({...previous,cvv:''}))}}/>

  if (receipt) return <section id="home" className="wrap py-12 md:py-20">
    <div className="mx-auto max-w-lg rounded-2xl border border-ink/10 bg-white p-6 text-center shadow-xl sm:p-10">
      <span className="mx-auto mb-5 grid h-20 w-20 place-items-center rounded-full bg-yellow-400"><CheckCircle2 size={40} aria-hidden="true"/></span>
      <p className="mb-2 text-xs font-bold uppercase tracking-widest text-yellow-900">Booking confirmed</p>
      <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-extrabold tracking-tight">{receipt.payment.status === 'cash-due' ? 'Your ride is booked' : 'Payment successful'}</h1>
      <p className="mt-3 text-sm text-ink/65">{receipt.payment.status === 'cash-due' ? 'Pay your driver in cash after the trip.' : 'Your payment is complete. You’re all set for your ride.'}</p>
      <dl className="my-6 space-y-3 rounded-xl bg-paper p-5 text-left text-sm">
        <div className="flex justify-between gap-4"><dt className="text-ink/60">Booking reference</dt><dd className="font-bold">{receipt.id}</dd></div>
        <div className="flex justify-between gap-4"><dt className="text-ink/60">Payment</dt><dd className="font-bold">{PAYMENT_METHODS.find(item => item.id === receipt.payment.method).label}</dd></div>
        <div className="flex justify-between gap-4 border-t border-ink/10 pt-3"><dt>{receipt.payment.status === 'cash-due' ? 'Due after trip' : 'Amount paid'}</dt><dd className="text-xl font-extrabold">{formatMoney(trip.fare)}</dd></div>
      </dl>
      <button type="button" onClick={onViewRide} className="btn w-full bg-ink text-white">View your ride<ArrowRight size={18}/></button>
      <p className="mt-4 text-xs text-ink/55">Thank you for choosing Bykse.</p>
    </div>
  </section>

  if (processing && !cash) return <section id="home" className="wrap py-12 md:py-20">
    <div className="mx-auto max-w-lg rounded-2xl border border-ink/10 bg-white p-6 text-center shadow-xl sm:p-10">
      <span className="mx-auto mb-6 grid h-20 w-20 place-items-center rounded-full bg-yellow-400/20 text-yellow-900"><LoaderCircle size={40} className="animate-spin motion-reduce:animate-none" aria-hidden="true"/></span>
      <div role="status" aria-live="polite">
        <p className="mb-2 text-xs font-bold uppercase tracking-widest text-yellow-900">Payment in progress</p>
        <h1 ref={headingRef} tabIndex={-1} className="text-3xl font-extrabold tracking-tight">Waiting for payment confirmation</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/65">Please keep this page open while your payment is confirmed.</p>
      </div>
      <div className="my-6 rounded-xl bg-paper p-5">
        <p className="text-xs font-semibold text-ink/60">{PAYMENT_METHODS.find(item => item.id === method).label}</p>
        <p className="mt-2 text-3xl font-extrabold">{formatMoney(trip.fare)}</p>
      </div>
      <ol className="space-y-4 text-left text-sm">
        <li className="flex items-center gap-3"><CheckCircle2 size={20} className="shrink-0 text-yellow-900" aria-hidden="true"/><span>Payment submitted</span></li>
        <li aria-current="step" className="flex items-center gap-3 font-bold text-yellow-900"><LoaderCircle size={20} className="shrink-0 animate-spin motion-reduce:animate-none" aria-hidden="true"/><span>Awaiting confirmation</span></li>
        <li className="flex items-center gap-3 text-ink/45"><Clock size={20} className="shrink-0" aria-hidden="true"/><span>Confirming your ride</span></li>
      </ol>
    </div>
  </section>

  return <section id="home" className="wrap py-8 md:py-12">
    <button type="button" onClick={() => onBack(method)} disabled={processing} className="mb-6 inline-flex items-center gap-2 rounded-lg py-2 text-sm font-bold hover:text-yellow-900 disabled:opacity-50"><ArrowLeft size={17}/>Back to rides</button>
    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-yellow-900">One more step</p>
    <h1 ref={headingRef} tabIndex={-1} className="text-4xl font-extrabold tracking-tight md:text-5xl">Payment & checkout</h1>
    <p className="mt-3 text-sm text-ink/65">Review your trip and choose how to pay.</p>
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
      <div className="rounded-2xl border border-ink/10 bg-white p-5 shadow-xl sm:p-7">
        <h2 className="flex items-center gap-2 text-xl font-extrabold"><ReceiptText size={22} className="text-yellow-900"/>Your trip</h2>
        <div className="my-5 flex items-center gap-3 rounded-xl bg-yellow-400/20 p-4"><trip.icon size={28} className="text-yellow-900"/><div><p className="font-extrabold">{trip.ride}</p><p className="text-xs text-ink/65">{trip.km} km · Approx. {trip.travelMin} min</p></div></div>
        <div className="space-y-5 border-b border-ink/10 pb-6">
          <div className="flex items-start gap-3"><Navigation size={18} className="mt-0.5 shrink-0 text-yellow-900"/><div><p className="text-xs text-ink/60">Pickup</p><p className="mt-1 break-words text-sm font-semibold">{trip.from}</p></div></div>
          <div className="flex items-start gap-3"><MapPin size={18} className="mt-0.5 shrink-0"/><div><p className="text-xs text-ink/60">Drop-off</p><p className="mt-1 break-words text-sm font-semibold">{trip.to}</p></div></div>
        </div>
        <dl className="mt-5 space-y-3 text-sm">
          <div className="flex justify-between gap-3"><dt className="text-ink/65">Base fare</dt><dd className="font-semibold">{formatMoney(trip.baseFare)}</dd></div>
          <div className="flex justify-between gap-3"><dt className="text-ink/65">Distance fare ({trip.km} km)</dt><dd className="font-semibold">{formatMoney(trip.fare - trip.baseFare)}</dd></div>
          <div className="flex justify-between gap-3 border-t border-ink/10 pt-4 text-lg font-extrabold"><dt>Total estimate</dt><dd>{formatMoney(trip.fare)}</dd></div>
        </dl>
        <p className="mt-4 text-xs leading-relaxed text-ink/55">This is the same fare shown in your ride selection. No additional checkout fees.</p>
      </div>
      <form onSubmit={submit} aria-busy={processing} className="rounded-2xl border border-ink/10 bg-white p-5 shadow-xl sm:p-7">
        <fieldset disabled={processing} className="disabled:opacity-60">
          <PaymentOptions value={method} onChange={value => {setMethod(value);setError('');setInvalidCardField(null)}} name="checkout-payment"/>
          {method === 'upi' && <div className="mt-5"><label htmlFor="checkout-upi" className="text-sm font-bold">UPI ID</label><input id="checkout-upi" value={upi} placeholder="name@bank" onChange={event => {setUpi(event.target.value);setError('')}} required maxLength={100} autoComplete="off" spellCheck={false} aria-describedby="upi-help" className="mt-2 w-full rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm"/><p id="upi-help" className="mt-2 text-xs text-ink/60">Enter the UPI ID linked to your bank account.</p></div>}
          {method === 'card' && <CardDetails value={card} invalidField={invalidCardField} onChange={(name,value)=>{setCard(previous=>({...previous,[name]:value}));setError('');setInvalidCardField(null)}}/>}
          {cash && <p className="mt-5 flex items-start gap-2 rounded-lg bg-yellow-400/30 p-3 text-sm"><Banknote size={19} className="mt-0.5 shrink-0"/>Keep {formatMoney(trip.fare)} ready to pay your driver after the trip.</p>}
          {error && <p id="checkout-payment-error" role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
          <div className="mt-6 flex items-center justify-between text-sm"><span className="text-ink/65">{cash ? 'Pay after trip' : 'Payment total'}</span><strong className="text-2xl">{formatMoney(trip.fare)}</strong></div>
          <button type="submit" className="btn mt-4 w-full btn-primary text-ink disabled:translate-y-0">{processing ? <><LoaderCircle size={19} className="animate-spin"/>Confirming…</> : <>{cash ? 'Confirm cash booking' : `Pay ${formatMoney(trip.fare)} & book`}<Check size={18}/></>}</button>
        </fieldset>
        <p className="mt-4 text-center text-xs leading-relaxed text-ink/55">Review your trip and payment method before confirming.</p>
      </form>
    </div>
  </section>
}
