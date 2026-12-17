import {BRAND} from '../data'

export default function Logo({onDark = false}) {
  return <a href="#home" aria-label={`${BRAND} home`} className={`inline-flex h-12 w-40 shrink-0 items-center justify-center overflow-hidden ${onDark ? 'rounded-lg bg-white' : ''}`}>
    <img src="/images/logo.png" alt={BRAND} className="w-80 max-w-none shrink-0" width={2172} height={724}/>
  </a>
}
