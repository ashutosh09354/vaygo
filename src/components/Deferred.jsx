import {Component,Suspense,useEffect,useRef} from 'react'

function Status({label,onClose,failed=false}){
 const dialogRef=useRef(null)
 useEffect(()=>{
  if(!onClose)return
  const previousFocus=document.activeElement
  const previousOverflow=document.body.style.overflow
  document.body.style.overflow='hidden'
  dialogRef.current.showModal()
  return()=>{document.body.style.overflow=previousOverflow;previousFocus?.focus()}
 },[onClose])
 const content=<>
  <p role={failed?'alert':'status'} className="text-sm font-semibold">{failed?'This section could not load. Please reload the page to try again.':label}</p>
  {failed&&<button type="button" onClick={()=>window.location.reload()} className="btn btn-primary mt-4">Reload page</button>}
  {onClose&&<button type="button" onClick={onClose} className="mt-4 block rounded-lg border border-ink/20 px-4 py-2 text-sm font-bold">Cancel</button>}
 </>
 return onClose
  ? <dialog ref={dialogRef} aria-label={label} onCancel={onClose} className="w-[calc(100%-2rem)] max-w-md rounded-xl bg-white p-6 text-ink shadow-xl backdrop:bg-ink/60">{content}</dialog>
  : <div className="wrap min-h-80 py-16">{content}</div>
}

class LoadError extends Component{
 state={failed:false}
 static getDerivedStateFromError(){return {failed:true}}
 render(){return this.state.failed?<Status {...this.props} failed/>:this.props.children}
}

export default function Deferred({children,label='Loading page…',onClose}){
 return <LoadError label={label} onClose={onClose}><Suspense fallback={<Status label={label} onClose={onClose}/>}>{children}</Suspense></LoadError>
}
