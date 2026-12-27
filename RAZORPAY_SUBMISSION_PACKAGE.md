# Dear Basket — Razorpay Submission Package

Prepared for the **verification-only public website**. This package does not add customer ordering or payment integration.

## 1. Public website URL

The GitHub repository is public at:

`https://github.com/Mohan-madhu/Dear-Basket-Web`

This is **not** the website URL Razorpay should review. Submit the deployed HTTPS website URL after hosting is configured:

`[DEPLOYED HTTPS WEBSITE URL — TO BE ADDED]`

## 2. Policy URLs

After deployment, use the same domain with these paths/hash routes:

- `/` — Home
- `/#/about` — About Us
- `/#/services` — Services / static product proof
- `/#/pricing` — Pricing
- `/#/contact` — Contact Us / customer support
- `/#/delivery` — Delivery Policy
- `/#/refunds` — Cancellation and Refund Policy
- `/#/privacy` — Privacy Policy
- `/#/terms` — Terms and Conditions

The site currently uses hash routes so the static Vite deployment works without server rewrite configuration.

## 3. Static service and pricing proof

The website publicly describes:

- Fresh Milk
- Groceries
- Food Delivery
- Pricing shown in INR before an order/payment decision
- Service area: Vengur, Thiruverumber and Trichy, Tamil Nadu

The pricing page is informational only in this verification phase. It does not create orders or accept payments.

## 4. Sample invoice

Printable sample invoice:

`/sample-invoice.html`

Local source: `public/sample-invoice.html`

Open it in a browser and use **Print → Save as PDF** if Razorpay requests a PDF upload. It is clearly marked as a sample and contains no real customer data.

## 5. Test customer credentials

Do not publish credentials in this repository or on the website. Provide them only in Razorpay Dashboard if Razorpay asks for a login account.

The existing QA customer test account is available internally. Do not write its password in this public repository. Confirm that the account remains valid, then provide the mobile number and password only inside the Razorpay Dashboard if Razorpay asks for login access. If the public verification website does not require login, select **No** in the Razorpay website review form.

## 6. Business/KYC details

Public business details currently used:

- Business/app name: `DEAR BASKET`
- Email: `Dearbasket369@gmail.com`
- Phone/WhatsApp: `8220991664`
- Address: `3/48 Shanmugavel Hub, Ground Floor, Vallalar Thottam, Vengur, Thiruverumber, Trichy, Tamil Nadu, India`
- Service areas: `Vengur, Thiruverumber and Trichy, Tamil Nadu`

Submit privately through Razorpay:

- PAN/KYC documents
- Bank account holder: `DEAR BASKET`
- Bank account number
- IFSC code
- GST certificate, if applicable
- FSSAI certificate, if applicable for the food business category

Bank account number and IFSC are intentionally not stored in this public repository or website.

## 7. App link

No public app-store URL is currently available in this repository. If Razorpay is reviewing the mobile app, provide the approved Play Store/App Store link or a secure review link separately. Do not submit a local APK file path as a public app URL.

## Final checks before submission

- Deploy the site over HTTPS.
- Replace the remaining business-hours and GST/FSSAI notices if applicable.
- Confirm all policy links work from the deployed domain.
- Confirm the sample invoice displays correctly.
- Confirm the public website does not expose bank credentials.
- Provide test credentials only through Razorpay Dashboard when requested.
