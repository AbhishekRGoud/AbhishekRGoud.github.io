# Portfolio measurement plan

## Scope

This document describes the lightweight measurement layer added to the portfolio. The site sends privacy-conscious custom events to the existing Google Tag Manager container:

- Container: `GTM-MF57F5N8`
- Loader: shared `assets/site-shell.js`
- Existing homepage loader: retained and guarded against duplicate initialization
- No new analytics vendor, cookie banner, server endpoint, or form-data collection is introduced by this change

The existing GA4 property and web stream have now been verified:
- GA4 property: `properties/567498311` (Abhishek Goud)
- Web stream: `abhishekrgoud.github.io`
- Measurement ID: `G-3CELGX52YG`
- Existing GTM container: `GTM-MF57F5N8`

The GTM container must still be checked in Google Tag Manager to confirm that a Google tag targets `G-3CELGX52YG` and that the custom event tags below are configured and published. The repository change loads the existing container site-wide and pushes events to `dataLayer`; it does not create or publish GTM tags.

GA4 Admin measurement-health check currently reports one web stream, no configuration issues, and one existing key event named `purchase`. Enhanced Measurement is enabled, including form interactions. Review the existing form interaction events during GTM Preview to avoid interpreting automatic form-submit events as successful enquiries. The custom `portfolio_contact_submit_success` event is the success signal because it fires only after the existing Worker returns success.

## Events emitted

| Event | Trigger | Safe parameters |
| --- | --- | --- |
| `portfolio_contact_cta_click` | Contact page or contact-modal link clicked | `cta_label`, `cta_location`, `page_path` |
| `portfolio_contact_modal_open` | Contact modal opens | `page_path` |
| `portfolio_contact_submit_success` | Existing contact form success panel becomes visible after the Worker confirms success | `form_type`, `page_path` |
| `portfolio_resume_click` | Resume link clicked | `cta_label`, `cta_location`, `page_path` |
| `portfolio_projects_click` | Projects link clicked | `cta_label`, `cta_location`, `page_path` |
| `portfolio_linkedin_click` | LinkedIn profile link clicked | `cta_label`, `cta_location`, `page_path` |
| `portfolio_github_click` | GitHub profile link clicked | `cta_label`, `cta_location`, `page_path` |

The event layer deliberately excludes form values, names, company names, email addresses, phone numbers, message text, filenames, attachment metadata and query-string values.

## Google Tag Manager configuration checklist

1. Open the existing container `GTM-MF57F5N8` and confirm it is the correct portfolio container.
2. Confirm a GA4 property is available. Do not create a new property until checking whether one already exists.
3. Configure or verify the GA4 Google tag with Measurement ID `G-3CELGX52YG`.
4. Create Custom Event triggers using the exact event names listed above.
5. Map only the safe parameters listed in the table to GA4 event parameters.
6. Do not enable form-field scraping, automatic form interaction capture, enhanced measurement options that collect user-entered data, or custom variables that read form inputs.
7. Use GTM Preview/Tag Assistant to verify one event per interaction and confirm that no duplicate page views or duplicate container loads occur.
8. Publish the GTM container only after reviewing the preview. Publishing the website branch does not publish GTM configuration.

## Manual weekly measurement tracker

Record the following once per week in Google Analytics 4 (or the approved analytics destination):

| Metric | What to review |
| --- | --- |
| Organic sessions | Organic search traffic and week-over-week direction |
| Search landing pages | Homepage, About, Projects, Laravel expertise, Articles and Contact |
| Contact CTA clicks | `portfolio_contact_cta_click` |
| Successful enquiries | `portfolio_contact_submit_success` |
| Resume interest | `portfolio_resume_click` |
| Project interest | `portfolio_projects_click` |
| Professional profile interest | LinkedIn and GitHub click events |
| Search visibility | Search Console clicks, impressions, CTR and average position by query/page |

Annotate major content changes and publication dates so traffic movement can be interpreted in context. Avoid treating a single week's movement as proof of SEO impact; compare rolling 28-day periods and inspect query/page mix.

## Release verification

- Verify the GTM container loads on the homepage and all public pages that include the shared site shell.
- Verify the homepage does not load the container twice (its legacy loader is detected by the shared loader).
- Verify contact CTA, modal-open and successful-submit events in GTM Preview.
- Submit a real contact form only during an approved test window; confirm email delivery separately from analytics.
- Confirm no personal or form content appears in the data layer or analytics requests.
- Confirm the resume page remains `noindex` and is not used as an SEO landing page.

## Current limitation

The GA4 property and web Measurement ID are confirmed. The property currently has one web stream and no Admin measurement-health issues. However, the currently published GTM tags have not been inspected, so it is not yet confirmed that the GTM container sends data to `G-3CELGX52YG` or that the custom events appear in GA4. Verify these in GTM Preview and GA4 Realtime/DebugView before treating the new events as operational.
