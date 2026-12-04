# Portfolio contact backend — Cloudflare + Brevo free-tier setup

This Worker replaces FormSubmit only after the Cloudflare resources and Brevo sender are configured and tested. The existing live form remains untouched until frontend cutover.

## Free-tier services

- Cloudflare Workers Free: 100,000 requests/day.
- Cloudflare R2 Standard free allowance: 10 GB-month storage, 1 million Class A and 10 million Class B operations/month; internet egress is free.
- Cloudflare Turnstile: free bot protection.
- Brevo Free: 300 email sends/day, including transactional emails.

Check current limits in provider dashboards. Do not enable paid upgrades or paid overages.

## Important sender limitation (no custom domain)

Brevo requires a registered sender. A Gmail address cannot be domain-authenticated because you do not control Gmail's DNS. Brevo may let you register and verify an individual Gmail sender by sending a 6-digit code, but its documentation warns that free-email sender domains cannot be authenticated and may be filtered or rejected by recipient providers.

We will try `abhishek.goud1143@gmail.com` as the sender only after Brevo confirms it as a verified sender. This is a best-effort free setup, not a deliverability guarantee. If Brevo blocks it or Gmail/Outlook reject messages, a domain you control will be required for reliable delivery. Do not spoof another sender's address.

## 1. Create Cloudflare resources

1. Sign in to Cloudflare.
2. Open **Workers & Pages** and create a Worker named `abhishek-portfolio-contact`.
3. Open **Storage & databases → R2** and create a Standard bucket named `abhishek-portfolio-private-files`.
4. Keep the bucket private. Do not enable public development URLs.
5. Add an R2 binding to the Worker:
   - Variable name: `CONTACT_FILES`
   - Bucket: `abhishek-portfolio-private-files`
6. Deploy `worker.js` as the Worker entry point (or use Wrangler from this folder).

## 2. Configure Turnstile

1. In Cloudflare, open **Turnstile** and create a Managed widget for hostname `abhishekrgoud.github.io`.
2. Copy its **site key** (public) and **secret key** (private).
3. Add Worker secret `TURNSTILE_SECRET_KEY` with the secret key.
4. Keep the site key for the later frontend integration. Never put the secret key in HTML/JavaScript.

## 3. Configure Brevo

1. Create/sign in to a Brevo account and remain on the Free plan.
2. Open **Settings → Senders, Domains, IPs → Senders**.
3. Add sender name `Abhishek Goud` and sender email `abhishek.goud1143@gmail.com`.
4. Check that inbox for Brevo's 6-digit sender verification code and complete verification.
5. If Brevo refuses this sender or flags it as unsupported, stop here. Do not substitute a fake sender address.
6. In Brevo, create a transactional API key.
7. Add these Worker variables/secrets:
   - Secret `BREVO_API_KEY` = Brevo transactional API key
   - Secret `OWNER_EMAIL` = `abhishek.goud1143@gmail.com`
   - Variable `FROM_EMAIL` = `abhishek.goud1143@gmail.com`
   - Variable `FROM_NAME` = `Abhishek Goud`

Brevo's Free plan currently includes 300 email sends per day and transactional email. Free Gmail sender addresses cannot be domain-authenticated, so delivery can be poor or rejected. Test both notification and acknowledgement to real inboxes (including spam folders) before going live.

## 4. Deploy

From this folder, after installing Wrangler and authenticating to Cloudflare:

```bash
npx wrangler login
npx wrangler deploy
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put BREVO_API_KEY
npx wrangler secret put OWNER_EMAIL
```

Set `FROM_EMAIL` and `FROM_NAME` as Worker variables in the Cloudflare dashboard. Confirm the R2 binding is attached.

The resulting endpoint is:
`https://abhishek-portfolio-contact.<YOUR-CLOUDFLARE-SUBDOMAIN>.workers.dev/api/contact`

## 5. Frontend cutover — only after tests pass

Do not switch the live form until:
- Worker responds to OPTIONS and POST.
- R2 binding is connected and private.
- Turnstile site and secret keys work.
- Brevo shows the sender as verified and the API key works.
- Owner notification arrives at `abhishek.goud1143@gmail.com`.
- Visitor acknowledgement arrives at a separate test mailbox.
- Attachment upload and token-protected download are tested.

Then replace the FormSubmit action with a JavaScript `fetch()` to the Worker endpoint, add Turnstile using the public site key, and show success inline. Keep the current field names and 9 MB frontend limit. Remove old FormSubmit hidden fields and redirect only during this tested cutover.

## Security and retention

- R2 bucket stays private; files are downloaded only through a random 256-bit token.
- Notification email includes a private tokenized download URL; treat it as confidential.
- Worker checks required fields, consent, honeypot, submission timing, Turnstile, file extension, size and basic file signature.
- A syntactically valid email address does not prove mailbox ownership. Sending an acknowledgement is not equivalent to email verification.
- Configure an R2 lifecycle rule to delete objects under `enquiries/` after 30 days (or a retention period you choose).
- Never commit API keys or Turnstile secrets to GitHub.
