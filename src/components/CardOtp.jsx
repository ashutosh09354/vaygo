import {useEffect, useRef, useState} from 'react'
import {ArrowLeft, ShieldCheck} from 'lucide-react'
import {formatMoney} from './PaymentOptions'

// Accept any six digits for this local presentation, without verifying a real bank OTP.
const OTP_LIFETIME = 180000
const RESEND_DELAY = 30000

export default function CardOtp({lastFour, amount, onVerify, onBack}) {
  const [code, setCode] = useState('')
  const [issuedAt, setIssuedAt] = useState(Date.now)
  const [now, setNow] = useState(Date.now)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const inputRef = useRef(null)
  const verifiedRef = useRef(false)
  const remaining = Math.max(0, Math.ceil((issuedAt + OTP_LIFETIME - now) / 1000))
  const resendIn = Math.max(0, Math.ceil((issuedAt + RESEND_DELAY - now) / 1000))

  useEffect(() => {
    inputRef.current?.focus()
    window.scrollTo({top: 0, behavior: 'instant'})
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])

  function verify(event) {
    event.preventDefault()
    if (verifiedRef.current) return
    if (Date.now() >= issuedAt + OTP_LIFETIME) {
      setError('This code has expired. Resend OTP to continue.')
      return
    }
    if (!/^\d{6}$/.test(code)) {
      setError('Enter the 6-digit OTP.')
      inputRef.current?.focus()
      return
    }
    verifiedRef.current = true
    setCode('')
    onVerify()
  }

  function resend() {
    const timestamp = Date.now()
    if (timestamp < issuedAt + RESEND_DELAY) return
    setIssuedAt(timestamp)
    setNow(timestamp)
    setCode('')
    setError('')
    setNotice('Verification code refreshed. You can enter your OTP now.')
    inputRef.current?.focus()
  }

  return <section id="home" className="wrap py-12 md:py-20">
    <div className="mx-auto max-w-lg rounded-2xl border border-ink/10 bg-white p-6 shadow-xl sm:p-10">
      <button type="button" onClick={onBack} className="mb-6 inline-flex items-center gap-2 rounded-lg text-sm font-bold hover:text-yellow-900"><ArrowLeft size={17}/>Back to payment</button>
      <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-yellow-400/20 text-yellow-900"><ShieldCheck size={32} aria-hidden="true"/></span>
      <h1 className="text-center text-3xl font-extrabold tracking-tight">Verify card payment</h1>
      <p id="card-otp-description" className="mt-3 text-center text-sm leading-relaxed text-ink/65">Enter your 6-digit OTP to authorize the payment for card ending in {lastFour}.</p>
      <div className="my-6 rounded-xl bg-paper p-4 text-center"><p className="text-xs text-ink/60">Payment amount</p><p className="mt-1 text-2xl font-extrabold">{formatMoney(amount)}</p></div>
      <form onSubmit={verify}>
        <label htmlFor="card-otp" className="text-sm font-bold">One-time password (OTP)</label>
        <input ref={inputRef} id="card-otp" name="card-otp" type="text" inputMode="numeric" autoComplete="one-time-code" value={code} onChange={event => {setCode(event.target.value.replace(/\D/g, '').slice(0, 6));setError('');setNotice('')}} required pattern="[0-9]{6}" maxLength={6} placeholder="000000" disabled={remaining === 0} aria-invalid={!!error} aria-describedby={`card-otp-description card-otp-expiry${error ? ' card-otp-error' : ''}`} className="mt-2 w-full rounded-xl border border-ink/15 bg-paper px-4 py-4 text-center text-2xl font-bold tracking-[0.4em] disabled:opacity-50"/>
        <p id="card-otp-expiry" className="mt-3 text-center text-xs text-ink/60">{remaining > 0 ? `Code expires in ${Math.floor(remaining / 60)}:${String(remaining % 60).padStart(2, '0')}` : 'Code expired. Resend OTP to continue.'}</p>
        {error && <p id="card-otp-error" role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
        {notice && <p role="status" className="mt-4 text-center text-sm text-yellow-900">{notice}</p>}
        <button type="submit" disabled={remaining === 0} className="btn mt-5 w-full btn-primary text-ink disabled:translate-y-0 disabled:opacity-50">Verify & pay {formatMoney(amount)}</button>
      </form>
      <p className="mt-5 text-center text-sm text-ink/60">Need another code?{' '}<button type="button" onClick={resend} disabled={resendIn > 0} className="rounded font-bold text-yellow-900 hover:underline disabled:opacity-50">{resendIn > 0 ? `Resend OTP in ${resendIn}s` : 'Resend OTP'}</button></p>
    </div>
  </section>
}
