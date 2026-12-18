import {lazy} from 'react'
import Deferred from './Deferred'

const AuthModal=lazy(()=>import('./AuthModal'))

export default function LazyAuthModal(props){
 return <Deferred label="Loading account form…" onClose={props.onClose}><AuthModal {...props}/></Deferred>
}
