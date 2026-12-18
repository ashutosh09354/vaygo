export const POLICIES = [
  {
    id: 'privacy-policy', title: 'Privacy Policy', summary: 'What information you enter and how the site uses it.',
    sections: [
      ['Account information', 'When you sign up, your name, email address, and a salted password hash are saved in this browser. Your password is not saved as plain text. Your signed-in email is kept for the current browser tab. These accounts are local to this browser.'],
      ['Trip information', 'Pickup, drop-off, selected ride, estimated fare, and booking details are used to display your trip. This information is held in page memory and resets when you refresh or leave the site.'],
      ['Career applications', 'Apply links on the Careers page open your email app with the selected role in the subject. You choose what information to include and whether to send it. The website does not collect or save application details through a form.'],
      ['Services you connect to', 'Location searches and map views use external services. Search text, map coordinates, and the network information needed to load those services may be received by their providers. See Location & Maps for details.'],
    ],
  },
  {
    id: 'terms', title: 'Terms & Conditions', summary: 'Using Bykse and understanding the booking experience.',
    sections: [
      ['Using your account', 'Log in or create an account before booking a ride. You can review ride options and estimated fares before signing in. Keep your login details private and use information you are comfortable entering into this website.'],
      ['Fares and trip estimates', 'Displayed fares are calculated from the selected ride’s base fare and estimated distance. Travel times, distances, and pickup times are estimates. The checkout page shows the total before you confirm.'],
      ['Current service', 'This website provides a frontend booking presentation. Driver matching, trip completion, payments, and OTP verification are simulated locally. A confirmed booking does not dispatch a real driver or create a real payment transaction.'],
    ],
  },
  {
    id: 'location', title: 'Location & Maps Policy', summary: 'Location permission, address searches, and map providers.',
    sections: [
      ['Your location permission', 'The site requests your browser location when you select “Use my current location.” You can decline permission and enter an address manually. You can change location permission in your browser settings.'],
      ['Address searches', 'Address search text and selected coordinates may be sent to Photon, the location search service, to find places or convert coordinates into an address. Using the map picker also performs address lookups.'],
      ['Map content', 'Map tiles and embedded route maps load from Google. Coordinates or route addresses used in a map may be included in these requests. External providers handle these requests under their own policies.'],
    ],
  },
  {
    id: 'browser-storage', title: 'Cookies & Browser Storage Policy', summary: 'How account and session information stays in your browser.',
    sections: [
      ['Local account storage', 'The site uses localStorage to keep browser-local accounts under the key “vaygo.demo.accounts.” Accounts remain there until the site data is cleared.'],
      ['Session storage', 'The active account email is stored in sessionStorage under “vaygo.demo.session.” Logging out removes that session entry. The session normally ends when you close the tab.'],
      ['Cookies and external content', 'The application does not set authentication or analytics cookies itself. Embedded maps and other external content may use cookies or similar technology according to the provider’s settings and your browser preferences.'],
    ],
  },
  {
    id: 'payments', title: 'Payment Policy', summary: 'Cash, UPI, card details, and payment confirmation.',
    sections: [
      ['Payment choices', 'Checkout offers Cash, UPI, and Credit / debit card. Cash is marked as due after the trip. UPI and card choices display a payment confirmation flow before the receipt.'],
      ['Card and UPI information', 'Entered card details and the UPI ID stay in component memory. They are not saved to browser storage or included in the booking receipt. The card fields are cleared when payment processing starts or you leave checkout.'],
      ['OTP and transactions', 'Card verification accepts any six-digit OTP for the presentation. No bank verification or SMS delivery occurs. The waiting screen and payment receipt represent a local flow; no money is charged.'],
    ],
  },
  {
    id: 'cancellations', title: 'Cancellation & Refund Policy', summary: 'Cancelling a booking and understanding payment status.',
    sections: [
      ['Cancelling a ride', 'Use Cancel in the assigned-rider panel to remove the current booking. Editing your route or closing the booking panel also clears the displayed booking. You can then choose another ride.'],
      ['Fees and refunds', 'The current website does not collect cancellation fees or process payments. Since no funds are transferred, cancelling a booking does not initiate a bank refund.'],
    ],
  },
  {
    id: 'data-choices', title: 'Data Retention & Your Choices', summary: 'Signing out, clearing saved accounts, and managing permissions.',
    sections: [
      ['Sign out', 'Choose Log out in the navigation to end the active account session. This does not delete the browser-local account, so you can sign in again.'],
      ['Remove local account information', 'Use your browser’s site-data settings to clear storage for this website. This removes saved accounts and the active session in that browser. Deleted browser-local accounts cannot be recovered through the site.'],
      ['Manage access', 'You can revoke location permission or block external content in your browser. Address search and map features may be limited when their external services cannot load.'],
    ],
  },
]
