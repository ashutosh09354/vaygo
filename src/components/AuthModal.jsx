import {useEffect, useRef, useState} from 'react'
import {Eye, EyeOff, LoaderCircle, Navigation, X} from 'lucide-react'
import {useAuth} from '../auth/AuthContext'

export default function AuthModal({initialMode, onClose}) {
  const {authenticate} = useAuth()
  const [mode, setMode] = useState(initialMode)
  const [form, setForm] = useState({name: '', email: '', password: '', confirm: ''})
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const dialogRef = useRef(null)
  const signup = mode === 'signup'

  useEffect(() => {
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    dialogRef.current.showModal()
    return () => {
      document.body.style.overflow = previousOverflow
      previousFocus?.focus()
    }
  }, [])

  const update = event => {
    setForm(previous => ({...previous, [event.target.name]: event.target.value}))
    setError('')
  }

  const changeMode = () => {
    setMode(signup ? 'login' : 'signup')
    setForm(previous => ({...previous, password: '', confirm: ''}))
    setShowPassword(false)
    setError('')
  }

  async function submit(event) {
    event.preventDefault()
    if (busy) return
    if (signup && form.password !== form.confirm) {
      setError('Passwords do not match.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await authenticate(mode, form)
      onClose()
    } catch (err) {
      setError(err.message || 'Something went wrong. Please try again.')
    } finally {
      setBusy(false)
    }
  }

  const inputClass = 'mt-1.5 w-full rounded-lg border border-ink/15 bg-paper px-3.5 py-3 text-sm'

  return <dialog ref={dialogRef} aria-labelledby="auth-title" aria-describedby="auth-description" onCancel={event => {if (busy) event.preventDefault(); else onClose()}} onClick={event => {if (event.target === event.currentTarget && !busy) onClose()}} className="auth-dialog w-[calc(100%-2rem)] max-w-md rounded-2xl bg-white p-0 text-ink shadow-2xl backdrop:bg-ink/60 backdrop:backdrop-blur-sm">
    <div className="relative p-6 sm:p-8">
      <button type="button" onClick={onClose} disabled={busy} aria-label="Close account form" className="absolute right-4 top-4 rounded-full p-2 hover:bg-paper disabled:opacity-50"><X size={20}/></button>
      <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-purple text-lime"><Navigation size={25} aria-hidden="true"/></span>
      <h2 id="auth-title" className="text-3xl font-extrabold tracking-tight">{signup ? 'Create your account' : 'Welcome back'}</h2>
      <p id="auth-description" className="mt-2 text-sm text-ink/65">{signup ? 'Join VAYGO and get ready for your next ride.' : 'Log in to your VAYGO account.'}</p>
      <form onSubmit={submit} className="mt-6" aria-busy={busy}>
        <fieldset disabled={busy} className="space-y-4 disabled:opacity-70">
          {signup && <label className="block text-sm font-semibold" htmlFor="auth-name">Full name<input autoFocus id="auth-name" name="name" value={form.name} onChange={update} autoComplete="name" required minLength={2} maxLength={80} placeholder="Your full name" className={inputClass}/></label>}
          <label className="block text-sm font-semibold" htmlFor="auth-email">Email address<input autoFocus={!signup} id="auth-email" name="email" type="email" value={form.email} onChange={update} autoComplete="email" required maxLength={254} placeholder="you@example.com" className={inputClass}/></label>
          <div>
            <label className="block text-sm font-semibold" htmlFor="auth-password">Password</label>
            <div className="relative">
              <input id="auth-password" name="password" type={showPassword ? 'text' : 'password'} value={form.password} onChange={update} autoComplete={signup ? 'new-password' : 'current-password'} required minLength={signup ? 8 : undefined} maxLength={128} aria-describedby={signup ? 'password-hint' : undefined} placeholder={signup ? 'Create a password' : 'Enter your password'} className={`${inputClass} pr-12`}/>
              <button type="button" onClick={() => setShowPassword(value => !value)} aria-label={showPassword ? 'Hide password' : 'Show password'} aria-pressed={showPassword} className="absolute right-2 top-3 rounded-md p-2 text-ink/60 hover:text-purple">{showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}</button>
            </div>
            {signup && <p id="password-hint" className="mt-1.5 text-xs text-ink/60">Use at least 8 characters.</p>}
          </div>
          {signup && <label className="block text-sm font-semibold" htmlFor="auth-confirm">Confirm password<input id="auth-confirm" name="confirm" type={showPassword ? 'text' : 'password'} value={form.confirm} onChange={update} autoComplete="new-password" required minLength={8} maxLength={128} placeholder="Re-enter your password" className={inputClass}/></label>}
          {error && <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">{error}</p>}
          <button type="submit" className="btn w-full bg-purple text-white disabled:translate-y-0">{busy && <LoaderCircle size={18} className="animate-spin" aria-hidden="true"/>}{busy ? 'Please wait…' : signup ? 'Create account' : 'Log in'}</button>
        </fieldset>
      </form>
      <p className="mt-5 text-center text-sm text-ink/70">{signup ? 'Already have an account?' : 'New to VAYGO?'}{' '}<button type="button" disabled={busy} onClick={changeMode} className="rounded font-bold text-purple hover:underline disabled:opacity-50">{signup ? 'Log in' : 'Sign up'}</button></p>
      <p className="mt-5 rounded-lg bg-paper p-3 text-xs leading-relaxed text-ink/65">Frontend demo: accounts are saved only in this browser. Use a password you don’t use elsewhere. Clearing browser data removes your account.</p>
    </div>
  </dialog>
}
