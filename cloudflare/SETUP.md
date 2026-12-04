# Portfolio contact backend — Cloudflare free tier

This Worker replaces the FormSubmit POST only after the Cloudflare and Resend setup is complete. The R2 bucket must remain private; do not enable public access or use an `r2.dev` URL.

## Services and free allowances

- Workers Free: 100,000 requests/day and 10 ms CPU/request.
- R2 Standard: 10 GB-month storage, 1 million Class A and 10 million Class B operations/month; internet egress is free.
- Resend Free: 3,000 emails/month, capped at 100/day.

Limits and pricing can change. Do not enable paid overages or upgrade prompts. Monitor usage in each dashboard.

## 1. Create Cloudflare resources

1. Sign in to Cloudflare.
2. Open **Workers & Pages** and create a Worker named `abhishek-portfolio-contact`.
3. Open **Storage & databases → R2** and create a Standard bucket named `abhishek-portfolio-private-files`.
4. Keep the bucket private. Do not enable public development URLs.
5. In the Worker settings, add an R2 binding:
   - Variable name: `CONTACT_FILES`
   - Bucket: `abhishek-portfolio-private-files`
6. Deploy `worker.js` as the Worker entry point (or use Wrangler from the `cloudflare` folder).

## 2. Configure Turnstile

1. In Cloudflare, open **Turnstile** and add a widget for hostname `abhishekrgoud.github.io`.
2. Choose Managed mode.
3. Copy the **site key** (public; used in the portfolio form) and **secret key** (private; Worker secret).
4. Add Worker secret:
   `TURNSTILE_SECRET_KEY` = the Turnstile secret key.

## 3. Configure Resend

1. Create a free Resend account.
2. Add a domain you own and verify it by publishing the DNS records Resend supplies (SPF/DKIM; add DMARC as recommended).
3. Use a sender such as `Portfolio <portfolio@YOUR-VERIFIED-DOMAIN>`.
4. Create an API key with sending permission.
5. Add Worker secrets/variables:
   - Secret `RESEND_API_KEY` = Resend API key
   - Secret `OWNER_EMAIL` = `abhishek.goud1143@gmail.com`
   - Variable `FROM_EMAIL` = verified sender address, e.g. `Portfolio <portfolio@YOUR-VERIFIED-DOMAIN>`

A verified sending domain is required to send reliably to arbitrary visitors. Do not put the Resend API key or Turnstile secret in GitHub or frontend JavaScript.

## 4. Deploy

From this folder, after installing Wrangler and authenticating to your Cloudflare account:

```bash
npx wrangler login
npx wrangler deploy
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put OWNER_EMAIL
```

Set `FROM_EMAIL` as a Worker variable in the Cloudflare dashboard (or add it to Wrangler vars). Ensure the R2 binding exists in the deployed Worker.

The resulting endpoint is:
`https://abhishek-portfolio-contact.<YOUR-CLOUDFLARE-SUBDOMAIN>.workers.dev/api/contact`

## 5. Frontend cutover

Do not switch the live form to this endpoint until all of these are ready:
- Worker deployed and responds to OPTIONS.
- R2 binding connected to the private bucket.
- Turnstile site key and secret key configured.
- Resend sending domain verified and API key configured.
- A test email successfully reaches the owner inbox.

Then update the form to submit with `fetch()` to the Worker endpoint, add the Turnstile widget using the site key, and display the success message inline. Remove the old FormSubmit hidden fields and redirect. Keep the existing field names and 9 MB client-side validation.

## Security notes

- Uploaded files are private in R2 and downloaded through a token-protected Worker endpoint.
- The notification email contains a private download URL; treat it as confidential.
- The Worker validates required fields, consent, honeypot, submission timing, Turnstile, file extension, size and basic file signature.
- A syntactically valid email address is not proof of mailbox ownership. The automatic acknowledgement is a useful deliverability signal, not a full email-verification challenge.
- Add a lifecycle rule to delete objects under `enquiries/` after 30 days (or your chosen retention period) to avoid storing personal documents indefinitely.
- Test with harmless sample documents before accepting real CVs or job descriptions.
