import {formatCardExpiry, formatCardNumber} from '../card'

export default function CardDetails({value, onChange, invalidField}) {
  const inputClass = 'mt-2 w-full min-w-0 rounded-lg border border-ink/15 bg-paper px-4 py-3 text-sm'
  const field = name => ({
    id: `card-${name}`,
    value: value[name],
    'aria-invalid': invalidField === name || undefined,
    'aria-describedby': invalidField === name ? 'checkout-payment-error' : undefined,
    className: inputClass,
  })

  return <div className="mt-5 space-y-4">
    <label className="block text-sm font-bold" htmlFor="card-number">Card number<input {...field('number')} name="card-number" type="text" inputMode="numeric" autoComplete="cc-number" placeholder="1234 5678 9012 3456" required maxLength={23} onChange={event => onChange('number', formatCardNumber(event.target.value))}/></label>
    <label className="block text-sm font-bold" htmlFor="card-name">Cardholder name<input {...field('name')} name="card-name" type="text" autoComplete="cc-name" placeholder="Name on card" required maxLength={80} onChange={event => onChange('name', event.target.value)}/></label>
    <div className="grid grid-cols-2 gap-4">
      <label className="block min-w-0 text-sm font-bold" htmlFor="card-expiry">Expiry date<input {...field('expiry')} name="card-expiry" type="text" inputMode="numeric" autoComplete="cc-exp" placeholder="MM/YY" required maxLength={5} onChange={event => onChange('expiry', formatCardExpiry(event.target.value))}/></label>
      <label className="block min-w-0 text-sm font-bold" htmlFor="card-cvv">CVV<input {...field('cvv')} name="card-cvv" type="password" inputMode="numeric" autoComplete="off" placeholder="•••" required minLength={3} maxLength={4} onChange={event => onChange('cvv', event.target.value.replace(/\D/g, '').slice(0, 4))}/></label>
    </div>
  </div>
}
