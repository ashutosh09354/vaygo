# Bykse
Run: `npm install && npm run dev`

Source layout: `src/pages/` contains Home, Careers, PrivacyCenter, and Checkout. `src/components/` contains shared UI and homepage sections. `src/auth/` contains the account context. `src/App.jsx` chooses the page and renders the shared navigation and footer.

JavaScript delivery: the homepage loads immediately; Careers, Privacy Center, account forms, checkout, and the Leaflet map (including its stylesheet) load on demand with React lazy imports. Loading states provide feedback, and failed downloads offer a page reload. Run `npm run build -- --manifest` to inspect the production chunk graph in `dist/.vite/manifest.json`.

Login and signup are frontend-only demos. Open **Log in** or **Sign up** in the navigation (inside the menu on mobile). Signup signs you in automatically; the navigation displays your name and a logout button. Sessions survive reloads in the same tab and end when the tab closes or you log out. Accounts remain in this browser until its site data is cleared.

Login or signup is required to book a ride. Guests can enter a route and compare fares; clicking **Book** opens the account form. Successful login or signup continues to checkout with the selected route, ride, and payment method. Closing the account form leaves the ride selection intact. Logging out during checkout returns to ride selection.

Demo accounts use localStorage with salted PBKDF2 password hashes; the active account email is in sessionStorage. Password hashing requires localhost or HTTPS. Use throwaway passwords. Browser storage can be edited by the user, so this does not provide real authentication or protect bookings/data. Production authentication requires a backend or hosted authentication provider. There is no email verification or password recovery in this frontend demo.

Images are served locally with responsive WebP sources and PNG/JPEG fallbacks. The originals live in `assets/image-sources/`; generated files in `src/assets/images/` are committed and imported through Vite so production filenames include content hashes. Below-fold images load lazily; the navigation logo loads eagerly. Image dimensions reserve space while loading.

After replacing an original, run `npm run images:optimize` and commit the generated files. Normal builds use the committed images and do not download or re-encode anything. Configure your production host to serve `/assets/` with `Cache-Control: public, max-age=31536000, immutable` and revalidate HTML on each visit.

The ride image originals were copied from the URLs already used by the site (confirm image licensing before launch):

- Bike: https://asset.autocarindia.com/static/models/colors/20260416_075433_5f5b1375.png?w=728&q=75&fm=auto
- Auto: https://static.vecteezy.com/system/resources/thumbnails/066/114/941/small/cng-auto-car-silhouette-line-art-illustration-of-eco-friendly-rickshaw-free-png.png
- Cab: https://png.pngtree.com/png-clipart/20230330/ourmid/pngtree-taxi-yellow-taxi-cartoon-png-image_6673884.png

The footer links to **Careers** at `#careers`. Visitors can filter career interests by team. Each **Apply** link opens an email to `support@vaygo.in` with the selected role in the subject. Role availability should be confirmed with the team. No application form is displayed, and nothing is automatically submitted or saved.

Payment and checkout are frontend demos with presentation-ready labels. In **Choose a ride**, select Cash, UPI, or Credit / debit card above the booking button. **Book** opens a checkout page with the route, fare breakdown, and payment selection. UPI accepts an ID such as `rider@upi`; card checkout provides card number, cardholder name, expiry, and CVV fields with format validation (13 to 19 digits for the card number). For presentations, use test details such as `4242 4242 4242 4242`, a future expiry date, and `123` for CVV. Card validation checks the entered format; it does not verify a bank account or charge a card. Card fields stay in component memory, clear on confirmation or leaving checkout, and are never included in the booking/receipt, saved to browser storage, or transmitted. Confirming creates a simulated receipt and continues to the existing rider matching flow. Cash remains due after the trip. No money is charged, and checkout/booking state resets on refresh. Card checkout requires a six-digit OTP before showing the payment waiting screen. For this local presentation, any six-digit OTP is accepted, including leading zeros. Codes expire after three minutes, and resend is available after 30 seconds. No SMS is sent; resend restarts the local verification session. Real payments and OTP delivery require a payment provider and server-side verification.

Before launch: connect a booking and fare API; replace sample fares, reviews, contact details, store and legal links; confirm the safety and verification claims match your operations.
Rename the brand in src/data.js and index.html (also the partner and contact emails).
