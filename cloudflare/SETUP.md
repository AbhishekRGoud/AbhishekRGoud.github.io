# Portfolio contact backend — Cloudflare Worker + Brevo (no R2)

The contact form sends enquiries through a Cloudflare Worker and Brevo transactional email. Attachments are sent directly to Brevo as base64 email attachments. No R2 bucket or separate file storage is used.

The existing live FormSubmit form must remain unchanged until the Worker and Brevo delivery are tested and the frontend is deliberately switched.

## Components

- Cloudflare Workers Free for the API endpoint.
- Cloudflare Turnstile for bot protection.
- Brevo Free for transactional email (check your current account quota in the Brevo dashboard).
- Cloudflare R2 is not required. Do not create an R2 bucket or add an R2 binding.

## Attachment constraints

- Accepted extensions: PDF, DOC, DOCX, TXT.
- Maximum attachment size: less than 4 MB.
- The Worker validates the file and attaches it to the owner notification email using Brevo's base64 attachment API.
- The visitor acknowledgement email does not include the uploaded file.
- Brevo's API documentation specifies a 20 MB total transactional email limit. Its help article also advises keeping transactional attachments below 4 MB. This implementation uses the stricter limit to reduce delivery failures.
- References: https://developers.brevo.com/reference/send-transac-email and https://help.brevo.com/hc/en-us/articles/4402811730962-Add-an-attachment-to-a-transactional-email
- Files are held in request memory only while the email is prepared and sent; this Worker does not persist uploaded files.

## Sender setup (no custom domain)

The verified sender for this setup is `abhigoudtesting@gmail.com`. Gmail sender domains cannot be authenticated by you through DNS because you do not control Gmail's DNS. Individual sender verification does not guarantee inbox placement; messages may be filtered or rejected. Test delivery to Gmail and Outlook, including spam folders.

## 1. Create the Cloudflare Worker

1. Sign in to Cloudflare.
2. Open **Workers & Pages** and create a Worker named `abhishek-portfolio-contact`.
3. Open the Worker code editor and replace the starter code with `cloudflare/worker.js` from this repository.
4. Save and deploy.
5. Do not configure an R2 binding. This Worker does not use R2.

The Wrangler configuration uses `worker.js` and has no storage binding.

## 2. Configure Turnstile

1. In Cloudflare, open **Turnstile** and create a Managed widget for hostname `abhishekrgoud.github.io`.
2. Copy the **site key** (public) and **secret key** (private).
3. Add Worker secret `TURNSTILE_SECRET_KEY` with the secret key.
4. Keep the site key for frontend integration. Never put the secret key in HTML/JavaScript.

## 3. Configure Brevo

1. Sign in to Brevo and remain on the Free plan.
2. Confirm sender `abhigoudtesting@gmail.com` is verified.
3. Create a transactional API key in Brevo.
4. Add these Worker secrets in **Settings → Variables and Secrets**:
   - Secret `BREVO_API_KEY` = Brevo transactional API key
   - Secret `OWNER_EMAIL` = `abhishek.goud1143@gmail.com`
5. Add these Worker variables:
   - `FROM_EMAIL` = `abhigoudtesting@gmail.com`
   - `FROM_NAME` = `Abhishek Goud`

Do not share API keys in chat, commit them to GitHub, or place them in frontend JavaScript.

## 4. Deploy

From this folder, after installing Wrangler and authenticating to Cloudflare:

```bash
npx wrangler login
npx wrangler deploy
npx wrangler secret put TURNSTILE_SECRET_KEY
npx wrangler secret put BREVO_API_KEY
npx wrangler secret put OWNER_EMAIL
```

Set `FROM_EMAIL` and `FROM_NAME` as Worker variables in the Cloudflare dashboard. No R2 setup is needed.

The endpoint will be:
`https://abhishek-portfolio-contact.<YOUR-CLOUDFLARE-SUBDOMAIN>.workers.dev/api/contact`

## 5. Test before frontend cutover

Do not switch the live portfolio form until all checks pass:

- Worker responds correctly to OPTIONS and POST.
- Turnstile site and secret keys work for hostname `abhishekrgoud.github.io`.
- Brevo accepts the API key.
- Owner notification arrives at `abhishek.goud1143@gmail.com`.
- Visitor acknowledgement arrives at a separate test mailbox.
- A small PDF and DOCX attachment arrive as email attachments and open correctly.
- A file at or above 4 MB is rejected with a clear validation message.
- Unsupported extensions and invalid file signatures are rejected.
- Brevo transactional logs show successful processing; check recipient spam folders too.

After testing, update the frontend to POST FormData to the Worker endpoint, add Turnstile using the public site key, and show success inline. Keep existing form field names and consent/honeypot protections. Change the frontend file limit to less than 4 MB. Remove old FormSubmit hidden fields only during this tested cutover.

## Security notes

- Files are not stored in R2 or another persistent storage service by this Worker.
- The Worker validates required fields, consent, honeypot, submission timing, Turnstile, extension, size, and basic file signature.
- Basic signature checks are not malware scanning. Do not claim uploaded documents are virus-free.
- A syntactically valid email address does not prove mailbox ownership. An acknowledgement is not email verification.
- Never commit API keys or Turnstile secrets to GitHub.
