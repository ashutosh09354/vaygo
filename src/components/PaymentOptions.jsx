import {Banknote, CreditCard, Smartphone} from 'lucide-react'

export const PAYMENT_METHODS = [
  {id: 'cash', label: 'Cash', detail: 'Pay your driver after the trip', icon: Banknote},
  {id: 'upi', label: 'UPI', detail: 'Pay using your UPI ID', icon: Smartphone},
  {id: 'card', label: 'Credit / debit card', detail: 'Pay with your card', icon: CreditCard},
]

export const formatMoney = amount => new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(amount)

export default function PaymentOptions({value, onChange, name = 'payment'}) {
  return <fieldset className="space-y-2">
    <legend className="mb-3 text-sm font-extrabold">Payment method</legend>
    {PAYMENT_METHODS.map(({id, label, detail, icon: Icon}) => <label key={id} className={`flex cursor-pointer items-center gap-3 rounded-xl border-2 p-3 transition ${value === id ? 'border-yellow-500 bg-yellow-400/20' : 'border-transparent bg-paper hover:border-ink/15'}`}>
      <Icon size={21} className="shrink-0 text-yellow-900" aria-hidden="true"/>
      <span className="min-w-0 flex-1"><span className="block text-sm font-bold">{label}</span><span className="block text-xs text-ink/60">{detail}</span></span>
      <input type="radio" name={name} value={id} checked={value === id} onChange={() => onChange(id)} className="h-4 w-4 shrink-0 accent-yellow-500"/>
    </label>)}
  </fieldset>
}
