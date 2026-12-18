import {BRAND} from '../data'

export default function Logo({onDark = false}) {
  return <a href="#home" aria-label={`${BRAND} home`} className={`inline-flex shrink-0 items-center justify-center ${onDark ? 'h-36 w-32 rounded-lg bg-white p-2' : 'h-16 w-20'}`}>
    <img src="/images/e4ef9c7f-b878-4a97-a098-542ba1fd05dc.png" alt={BRAND} className="h-full w-full object-contain" width={1188} height={1324}/>
  </a>
}
