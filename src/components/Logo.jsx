import {BRAND} from '../data'
import {images} from '../assets/images'
import Photo from './Photo'

export default function Logo({onDark = false,header = false}) {
  return <a href="#home" aria-label={`${BRAND} home`} className={`inline-flex shrink-0 items-center justify-center ${onDark ? 'h-36 w-32 rounded-lg bg-white p-2' : header ? 'h-[72px] w-[90px]' : 'h-16 w-20'}`}>
    <Photo {...images.logo} sizes={onDark?'112px':header?'90px':'80px'} eager={!onDark} alt={BRAND} className="h-full w-full object-contain"/>
  </a>
}
