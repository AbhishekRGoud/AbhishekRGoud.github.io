# SEO measurement and manual tracking

This file is the working measurement protocol for the portfolio. It is deliberately manual: **no scheduled rank checks, paid SERP checks, keyword-metric purchases or automatic publishing are enabled by this plan.**

## Scope

- Website: https://abhishekrgoud.github.io/
- Primary audience: recruiters and engineering teams in India and international markets
- Primary positioning: Senior Laravel Developer / Backend Engineer
- Conversion outcomes: relevant recruiter enquiries, backend engineering opportunities and project collaborations
- Primary measurement source: Google Search Console (GSC)
- Supporting sources: Google Analytics 4 (GA4), manual Google search observations and URL Inspection

## Existing rank trackers

The following OpenSEO trackers are configured for manual use only. Both are set to English, desktop + mobile, search depth 40. They currently contain no tracked keywords and have no completed checks.

| Market | Tracker ID | Schedule |
|---|---|---|
| India | 93eb43b6-725b-4a12-91e6-07e44f29899f | Manual |
| United States | c508af40-a815-443b-9fd7-9b653dd66d4f | Manual |

Adding keywords to these trackers can consume keyword-metric credits; therefore this implementation does not add keywords or initiate a paid check. Use the manual query log below until keyword tracking is explicitly approved with its cost.

## Query groups to review manually

Use the exact same query wording, country, language, device and signed-out/private browsing conditions each time. Record the date and the observed result URL/position. Search results vary by location, personalization and time; these observations are directional, not guaranteed rankings.

The profile location is India only. The candidate is seeking worldwide remote work only and is not open to relocation or office-based roles. International countries may be described as target remote hiring markets, never as current residence, local employment history or local offices.

| Group | Example query | Intended landing page |
|---|---|---|
| Branded | Abhishek Goud | Homepage |
| Branded role | Abhishek Goud Senior Laravel Developer | Homepage |
| Branded role | Abhishek Goud Backend Engineer | Homepage |
| Laravel role | Senior Laravel Developer in India | Laravel expertise |
| Laravel role | Laravel Backend Developer India | Laravel expertise |
| Skills | Laravel PHP REST API developer | Laravel expertise |
| Projects | Abhishek Goud Laravel projects | Projects |
| Leadership | Abhishek Goud technical lead Laravel | About |

## Baseline captured 2026-12-07

### Google Search Console

- Connected property: `https://abhishekrgoud.github.io/`
- Query performance window checked: 2026-09-04 through 2026-12-04 (last 3 months available at capture time).
- Result: zero query rows returned. This is not proof of zero visitors or zero impressions. Recheck property selection, date range, filters, reporting delay and GA4 before drawing a traffic conclusion.
- Previous 16-month GSC query read also returned zero rows; retain this as a data-quality / low-volume investigation item.

### URL Inspection

| URL | Google coverage at baseline | Declared / Google canonical |
|---|---|---|
| Homepage | Submitted and indexed; mobile crawl; fetch successful | Both homepage URL |
| About | URL is unknown to Google | Not yet available |
| Laravel expertise | URL is unknown to Google | Not yet available |
| Projects | URL is unknown to Google | Not yet available |

Next action: verify all four canonical URLs are present in the submitted sitemap, use GSC URL Inspection to request indexing for About, Laravel expertise and Projects, then recheck status after Google recrawls. Do not repeatedly submit without allowing crawl time.

## Monthly review checklist

1. Export GSC query and page performance for the last 28 days and compare with the previous 28 days.
2. Record clicks, impressions, CTR and average position separately for branded and non-branded queries.
3. Review India and United States manually for the query groups above; note device and observed result URL.
4. Inspect all four indexable URLs in GSC. Keep the resume page intentionally `noindex`.
5. Review GA4 organic landing sessions and contact-form conversion events. Do not treat missing GSC query rows as proof of zero traffic.
6. Check internal links, broken URLs, page titles, descriptions, canonical tags and sitemap changes.
7. Record one evidence-backed content improvement for the next month.

## Monthly record template

| Month | Market / device | Query | Observed position | Result URL | GSC clicks | GSC impressions | CTR | Avg. position | Notes / next action |
|---|---|---|---:|---|---:|---:|---:|---:|---|
| YYYY-MM | India / mobile |  |  |  |  |  |  |  |  |
| YYYY-MM | India / desktop |  |  |  |  |  |  |  |  |
| YYYY-MM | US / mobile |  |  |  |  |  |  |  |  |
| YYYY-MM | US / desktop |  |  |  |  |  |  |  |  |

## Guardrails

- Do not promise ranking positions or traffic outcomes.
- Do not use keyword stuffing, fabricated project metrics, fake testimonials or undisclosed client details.
- Keep the resume `noindex` directive intact.
- Do not run paid rank checks, change tracker schedules, or add credit-consuming tracked keywords without explicit cost approval.
- Do not merge, publish or deploy this branch without separate explicit approval.
