import {ChevronDown} from 'lucide-react'

const QUESTIONS = [
  ['How do I book a ride?', 'Enter your pickup and drop-off locations, select See prices, and choose Bike Taxi, Auto, or Cab. Pick a payment method and select Book to review your trip at checkout.'],
  ['Do I need an account to book?', 'Yes. Log in or create an account before continuing to checkout. You can compare ride options first. After signing in, your selected route, ride, and payment method are kept ready.'],
  ['How is the fare calculated?', 'Your fare estimate combines the selected ride’s base fare and estimated distance. Review the breakdown and total at checkout before confirming.'],
  ['Which payment options can I choose?', 'Choose Cash, UPI, or Credit / debit card. Cash is marked as due after the trip. Card checkout includes a six-digit OTP step before the payment confirmation screen.'],
  ['Can I enter a location without using GPS?', 'Yes. Type your pickup and drop-off addresses or use Set location on map. Sharing your current location is optional, and your browser will ask permission when you choose that option.'],
  ['Where can I find my ride OTP?', 'Once a driver is assigned, your four-digit ride OTP appears in the booking panel. Share it at pickup. This is separate from the six-digit OTP used during card checkout.'],
  ['Can I cancel or change my ride?', 'Use Cancel in the assigned-driver panel to clear your booking. To choose a different route, select Edit route and enter your new pickup and drop-off locations.'],
]

export default function FAQ() {
  return <section id="faq" aria-labelledby="faq-title" className="wrap pb-16 pt-4">
    <div className="space-y-7">
      <div>
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-yellow-900">Here to help</p>
        <h2 id="faq-title" className="h2">Frequently asked questions</h2>
        <p className="mt-4 text-base leading-relaxed text-ink/75">A few things to know before your next ride.</p>
      </div>
      <div className="divide-y divide-ink/10 overflow-hidden rounded-xl border border-ink/15 bg-white">
        {QUESTIONS.map(([question, answer], index) => <details key={question} open={index === 0} className="group">
          <summary className="faq-summary flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-base font-bold transition hover:bg-paper group-open:text-yellow-900 sm:px-6">
            <span>{question}</span><ChevronDown size={20} className="shrink-0 transition-transform group-open:rotate-180" aria-hidden="true"/>
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-ink/80 sm:px-6">{answer}</p>
        </details>)}
      </div>
    </div>
    <p className="mt-6 text-sm text-ink/65">For more details, visit our <a href="#privacy-center" className="rounded font-bold text-yellow-900 underline underline-offset-4">Privacy Center</a>.</p>
  </section>
}
