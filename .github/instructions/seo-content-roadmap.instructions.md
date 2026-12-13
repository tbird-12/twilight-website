---
applyTo: "**/*.astro, src/content/**, src/data/**"
---

# SEO Content Roadmap Rules

> **Data sources:** Google Search Console query-plus-page exports — 30-day (month) and 12-month (year) windows through December 2026, reconciled with the full Prioritized Redesign Action Plan. Technical work (301 redirects, page splits, old-URL cleanup) has been partially addressed; this document reflects the remaining gaps as of December 2026.

---

## Business and Brand Hierarchy

- Specialty-depth evaluations and consequential documentation are the primary premium and self-pay focus.
- High-masking expertise is a differentiator within ADHD, autism, AuDHD, and diagnostic evaluation services. It does not automatically mean self-pay.
- Describe insurance-supported and self-pay evaluations as having the same clinical rigor. Distinguish only the referral purpose, authorized scope, timing, payer requirements, documentation, and intended use.
- Do not imply that insurance or Medicaid guarantees coverage or that one payment pathway receives lower-quality clinical care.
- Do not imply that PDA, a CAT-Q-based result, masking, or adult high-masking presentation automatically requires a premium self-pay evaluation.

## Service Path Separation

- Specialty pages own psychoeducational, IEE, learning, PDA, adoption, benefits, guardianship, ESA, and documentation-focused transactional intent.
- Diagnostic evaluation pages own ADHD, autism, AuDHD, high-masking, differential diagnosis, and complex psychological-testing intent.
- Child psychological evaluation owns testing and diagnostic questions.
- Child and teen therapy owns treatment, anxiety, school refusal, regulation, parent involvement, and clinician-fit questions.
- Pediatric medication management owns medication evaluation, monitoring, collaboration, age eligibility, and prescribing questions.
- Therapy, testing, and medication content must not be presented as interchangeable. Cross-link when services overlap and state the boundary clearly.

## Educational Content

- CAT-Q and masking content is for adult self-reflection. State that it is simplified, research-based, non-diagnostic, and not official CAT-Q administration.
- The masking inventory should guide readers to interpretation and a diagnostic evaluation consultation, not automatically to a premium specialty page.
- PDA content lives on `/blog/clinical/what-is-pda-profile/`, which owns definitions, signs, misconceptions, differential questions, and the embedded evaluation inquiry.
- CPT and billing posts own plain-language explanation of clinical work, codes, testing time, interpretation, reporting, authorization, and payer limitations. Do not present them as a billing consultancy or guarantee of reimbursement.

## New Content Review

Before creating content, identify one primary audience, one primary question, one owner URL, and one intended next action.

Check for an existing service, specialty, clinician, or blog page before choosing a title or core phrase. New content should support the owner page with a distinct informational angle rather than duplicate its transactional copy.

For evaluations, include the referral purpose and payment-path limits when relevant. Link to maintained service or resource pages for changing fees, age limits, availability, waitlists, insurance participation, and clinician details.

Keep pediatric evaluation, pediatric therapy, and pediatric medication management in separate content paths. Each blog post should link to the service page that answers its primary question.

---

## Priority 0 — Redirects (Complete Before Any Content Work)

These are single-hop 301 redirects. Add all entries to `public/_redirects`. Every old URL that still appears in Search Console impressions costs equity when it points nowhere or resolves to the wrong page.

### 4 Cannibalizing Local Blog Posts
These posts are actively outranking or competing with their matching service pages. Merge any locally unique copy onto the service/specialty page, then redirect.

| From (blog post) | To (owner page) | Competing query |
|---|---|---|
| `/blog/clinical/adhd-testing-lexington-ky/` | `/services/adhd-testing/` | adhd testing lexington ky (pos 14.8 blog vs 22.0 service) |
| `/blog/clinical/autism-evaluation-lexington-ky/` | `/services/autism-testing/` | autism evaluation lexington ky (pos 17.6 blog vs 2.4 service) |
| `/blog/clinical/dyslexia-learning-disability-testing-lexington-ky/` | `/specialties/dyslexia-testing/` | dyslexia testing lexington ky (pos 15.8 blog vs 6.0 service) |
| `/blog/clinical/couples-counseling-lexington-ky/` | `/services/therapy/couples-counseling/` | couples counseling lexington ky (pos 10.9 blog vs 22.5 service) |

Also redirect the non-trailing-slash duplicate: `/blog/clinical/couples-counseling-lexington-ky` (no slash) → `/services/therapy/couples-counseling/`.

### Old Site URLs Still Generating Impressions (Year Data)
These are legacy URLs from prior site structures. They still draw Search Console impressions — that equity should flow to the correct canonical pages.

| From (old URL) | To (canonical) | Year impressions |
|---|---|---|
| `/services/autism-testing-ky` | `/services/autism-testing/` | 2,412 imp, 40 clk |
| `/services/autism-therapy-ky` | `/services/autism-testing/` | 1,389 imp, 3 clk |
| `/client-resources/fees-and-insurance` | `/resources/fees/` | 1,784 imp, 35 clk |
| `/client-resources/location` | `/about/locations/` | 1,256 imp, 5 clk |
| `/client-resources/online-testing-and-insurance-faq` | `/resources/faq/` | 427 imp |
| `/about/mission-vision-values` | `/about/` | 1,667 imp, 10 clk |
| `/catalog/` | `/resources/` | 1,932 imp, 10 clk |
| `/catalog` (no slash) | `/resources/` | 28 imp |
| `/about/twilight-psychology/` | `/about/` | 676 imp |
| `/about/heather-cornett` | `/about/clinicians/heather-cornett/` | 813 imp, 7 clk |
| `/about/staff/ashley-perkins/` | `/about/clinicians/` | 11 imp |
| `/about/staff/samantha-rodarte/` | `/about/clinicians/` | 48 imp |
| `/specialties/IEE/` (uppercase) | `/specialties/iee/` | 28 imp |
| `/specialties/pda-profile/` | `/specialties/` | 4 imp |

### `/welcome` noindex + trailing-slash rule
`/welcome` receives 377 clicks per year from paid/direct traffic. It **must** remain `robots="noindex, follow"` and must stay excluded from `sitemap-0.xml` via the filter in `astro.config.mjs`. Do not make it indexable.

Current `astro.config.mjs` does not set a global `trailingSlash` value, so there is no forced `/welcome/` → `/welcome` redirect loop. Do not add a slash-flip redirect unless the project later adopts an explicit trailing-slash rule; match the site's actual canonical route and keep the noindex status intact.

> Legacy redirect entries in `public/_redirects` are retained even when impressions decline, because they are still active 301s. Audit each destination to ensure it resolves directly to the final canonical page with no intermediate redirect chain (for example, `/about/heather-cornett` should resolve straight to `/about/clinicians/heather-cornett/` and not bounce through an alias).

---

## Priority 1 — Protect the Homepage While Fixing `/services/adhd-testing/`

**Why this matters:** The homepage (`/`) generates 6,510 impressions and 349 clicks per month (93,195 imp / 3,318 clk per year). It ranks at position 5.7 for `adhd testing lexington ky`, 3.3 for `adult adhd testing lexington ky`, and 5.1 for `dyslexia testing lexington ky`. Meanwhile `/services/adhd-testing/` sits at position 22.0 for `adhd testing lexington ky` despite holding position 4.4 for `adhd testing that takes insurance` and 6.0 for `adhd assessment for adults near me`.

**Rules:**
- Keep commercial testing keywords in the homepage `<title>` and H1. Do not strip `ADHD, Autism & Psychological Testing in Lexington, KY` to make the homepage an abstract brand router — it is currently carrying the local evaluation traffic.
- Do not remove the pathway chooser that links to evaluation services; it supports the keyword distribution that drives homepage ranking.
- Add a direct, prominent link from the homepage hero or pathway cards to `/services/adhd-testing/` using the exact anchor text `ADHD Testing & Evaluation`.
- When the redirected local blog copy from `/blog/clinical/adhd-testing-lexington-ky/` is merged into `/services/adhd-testing/`, include the adult high-masking and insurance-vs-self-pay sections on that page rather than splitting adult and child ADHD into separate URLs.
- Do not create a separate `/services/adhd-testing/adult/` or `/services/adhd-testing/child/` page split — consolidate both on `/services/adhd-testing/`.

---

## Priority 2 — Protect and Enrich the Three Service Winners

These three pages already hold strong Page-1 local positions. Any redesign must preserve their URL, `<title>`, H1, and core content signals.

### `/services/autism-testing/`
- Month: 3,004 impressions, 7 clicks. Year: 11,771 impressions, 103 clicks.
- Holds position 2.4 for `autism evaluation lexington ky` and 2.8 for `autism testing lexington ky`.
- **Action:** Keep the URL and existing local signals exactly. Expand with adult high-masking autism scope language and insurance-vs-self-pay section. Merge copy from the redirected `/blog/clinical/autism-evaluation-lexington-ky/` blog post. Add the `Service` schema block if not already present (see `/services/autism-testing.astro` as the reference implementation).
- **Do not** add a competing `/services/autism-testing/adult/` split page.

### `/specialties/dyslexia-testing/`
- Month: 909 impressions, 2 clicks. Year: 2,752 impressions, 9 clicks.
- Holds position 6.0 for `dyslexia testing lexington ky` and positions 14–32 for near-me variants (high opportunity).
- **Action:** Merge copy from the redirected dyslexia blog post. Add an FAQ schema section covering school accommodations, IEP readiness, and dyscalculia/dysgraphia. The near-me position gap (pos 17–33) can be narrowed by adding geographic copy and structured data.
- Also note: `/specialties/psychoeducational-evaluations/` has only 75 impressions per year — cross-link from dyslexia testing and add `knowsAbout` schema.

### `/about/clinicians/clinicians-lex-ky/`
- Month: 2,068 impressions, 8 clicks. Year: 10,898 impressions, 83 clicks.
- Holds position 7.3 for `psychologist lexington ky` and 9.6 for `therapist lexington ky`.
- **Action:** Treat this directory as a primary local SEO hub, not a plain staff list. Add the Lexington street address and `LocalBusiness` or `MedicalBusiness` structured data. Add filterable specialties. Add direct links to each service page. The local impressions at positions 7–13 indicate this page is eligible for top-5 with richer content and schema.

---

## Priority 3 — Convert High-Volume Informational Pages Into Mid-Funnel Bridges

These three pages generate 37% of all non-brand impressions. They need CTA bridges, not additional page splits.

### `/blog/billing/common-cpt-codes-used-in-psychological-testing/`
- Month: 8,378 impressions, 13 clicks. Year: 46,420 impressions, 60 clicks.
- Ranks at position 2.1 for `96136 and 96137`, 4.4 for `cpt code 96136`, 5.9 for `96136`.
- **40 organic clicks in year but 0 engaged sessions** — users click through and immediately leave.
- **Action (Action Item 10):** Put concise definitions of 90791, 96130, 96131, 96136, 96137, and relevant developmental codes in a summary table at the very top, before any introductory prose. Then explain why testing involves multiple codes, payer-unit limits, and when broader self-pay scope may apply. Add one contextual CTA to the evaluation-path page — do not leave the page as a pure CPT reference with no next step.
- Also address `/blog/billing/cpt-codes-medication-management/` (755 imp month, 0 clicks) — add a direct link to `/services/medication-management/` and a brief medication-management CTA.

### `/blog/clinical/what-is-pda-profile/`
- Month: 3,336 impressions, 4 clicks. Year: 6,169 impressions, 9 clicks.
- Ranks at position 9.9 for `pda profile` (943 imp), 8.7 for `pda assessment`, 7.9 for `audhd pda profile`.
- **Do not** create a separate `/specialties/pda-evaluations/` page that competes with this URL. The blog post is the ranking asset and should remain the primary informational URL.
- **Action:** Upgrade this post into a hybrid educational + evaluation booking hub. Add an evaluation-inquiry section below the educational content. Keep the informational sections intact (they drive the ranking). Add FAQ schema. Cross-link to `/services/autism-testing/` for PDA-within-autism questions; the page itself and the embedded inquiry section are the only conversion paths for this intent.
- The blog post should own educational and informational intent, while the evaluation inquiry flow remains embedded within the same URL rather than split into a competing specialty route.

### `/resources/masking-inventory/`
- Month: 2,037 impressions, **22 clicks** — the #1 non-brand click driver. Year: 5,966 impressions, 79 clicks.
- Ranks at position 3.3 for `masking quiz`, 5.4 for `masking test`, 9.3 for `catq test`.
- **Action:** Keep the inventory positioned as private adult self-reflection (non-diagnostic, not official CAT-Q administration). The post-inventory flow should route completions directly to `/services/autism-testing/` and `/services/adhd-testing/` via clear CTAs. Do not send every completion to a premium specialty page. Do not change the URL.

---

## Priority 4 — Right-Size Pediatric and Thin Specialty Pages (Post-Launch Backlog)

### Child and Teen Therapy
- Month: 4,935 impressions, 6 clicks. Year: 61,262 impressions, 38 clicks — the highest-impression page in the year dataset.
- Holds position 5.6 for `child therapist lexington ky` and 8.8 for `teen therapist near me`.
- **Action (post-launch):** Keep the three pediatric paths separated in navigation (Child Evaluation, Child & Teen Therapy, Pediatric Medication Management). Optimize `/services/therapy/child-and-teen-therapy/` for Lexington conversion — add local schema, strong geo copy, and direct CTA. The year CTR (38 clicks / 61,262 impressions = 0.06%) signals the page is ranking on broad pediatric queries it cannot convert; fix the title and meta description to narrow intent to converting families already searching for a Lexington therapist.
- Defer the 6-article pediatric blog cluster (Action Item 12) until after launch.

### Thin Specialty Pages
Year impressions: ESA 489, adoption 342, guardianship 284, IEE 188 (combined 1,303 imp / 2 clk).

**Decision:** Consolidate them before the next content sprint. Use a single lightweight documentation page for third-party evaluation categories (adoption, guardianship, ESA, benefits) and merge `/specialties/iee/` into `/specialties/psychoeducational-evaluations/`. Do not create a separate full-content page for each of the 7–8 specialty evaluation variants.

This plan reduces maintenance, concentrates link equity, and matches the roadmap's intent: specialty pages remain limited, high-signal intake destinations, while the actual evaluation content lives on the relevant owner pages or a small consolidated documentation hub.

Do not invest pre-launch copywriting effort on multiple standalone thin pages — their combined traffic does not justify it.

---

## Cannibalization Reference Table

| Query | Intended owner | Competing page | Month status |
|---|---|---|---|
| `adhd testing lexington ky` | `/services/adhd-testing/` (pos 22.0) | `/blog/clinical/adhd-testing-lexington-ky/` (pos 14.8) | ⚠️ redirect needed |
| `autism evaluation lexington ky` | `/services/autism-testing/` (pos 2.4) | `/blog/clinical/autism-evaluation-lexington-ky/` (pos 17.6) | ⚠️ redirect needed |
| `dyslexia testing lexington ky` | `/specialties/dyslexia-testing/` (pos 6.0) | `/blog/clinical/dyslexia-learning-disability-testing-lexington-ky/` (pos 15.8) | ⚠️ redirect needed |
| `couples counseling lexington ky` | `/services/therapy/couples-counseling/` (pos 22.5) | `/blog/clinical/couples-counseling-lexington-ky/` (pos 10.9) | ⚠️ redirect needed |
| `adhd testing lexington ky` | `/services/adhd-testing/` | `/` (pos 5.7) | ✅ homepage signal to protect |
| `pda profile` | `/blog/clinical/what-is-pda-profile/` (pos 9.9) | Do NOT add `/specialties/pda-evaluations/` | ✅ no split |

---

## High-Impression Opportunity Gaps

Queries generating substantial impressions with near-zero CTR — indicating a content or snippet gap rather than a ranking gap:

| Query | Page | Month imp | Month pos | Action |
|---|---|---|---|---|
| `aetna neuropsychological testing` | — | 173 imp (year) | ~11 | Add Aetna + testing mention in ADHD/autism page body or a dedicated blog post |
| `adhd treatment lexington ky` | `/` | 54 imp | ~16 | ADHD page or blog post |
| `adhd assessment for adults near me` | `/services/adhd-testing/` | 40 imp | 6.0 | On-page — include in meta description |
| `autism screening near me` | `/services/autism-testing/` | 545 imp | 35.8 | Near-me gap; add geographic + schema signals |
| `autism testing near me` | `/services/autism-testing/` | 243 imp | 20.2 | Same — near-me signals needed |
| `psychological testing near me` | `/` | 254 imp | 41.5 | Low priority — homepage can't own this alone |
| `therapist lexington ky` | `/about/clinicians/clinicians-lex-ky/` | 275 imp | 9.6 | Priority 2 enrichment |

### Medicaid keyword coverage (critical — data confirmed)
High-impression queries at positions 1–3 with 0 clicks confirm the snippet doesn't signal Medicaid acceptance:

- `adhd testing medicaid` — 63 impressions, 0 clicks, avg position **1.54**
- `adult autism diagnosis near me medicaid` — 56 impressions, 0 clicks, avg position **1.50**
- `adult autism testing near me medicaid` — 51 impressions, 0 clicks, avg position **2.80**

**Rule:** Every service page meta description covering a Medicaid-accepted service **must** include "Insurance and Kentucky Medicaid accepted" or equivalent. Do not rely on `/resources/insurances-accepted` alone — each service page must carry its own Medicaid signal.

---

## Remaining Action Items (Original Roadmap, Retained)

The following items from the original roadmap are still valid. Priority 0–4 above takes precedence; these address supporting and downstream work.

### Days 1–30
- **Action 1:** Reframe the homepage around specialty-depth evaluations. Hero → pathway chooser (specialty eval / ADHD-autism diagnostic / child/teen / therapy-medication). Keep commercial testing geo-keywords in `<title>` and H1.
- **Action 2:** Clinician-approve the insurance-vs-self-pay scope explanation: same clinical rigor, different authorization, timing, and intended use. Add to evaluation pages.
- **Action 3:** Define the pediatric service matrix (child eval, ADHD/autism testing, psychoeducational, child therapy, pediatric medication management) with age ranges, referral questions, and payment paths.
- **Action 4:** Add a child/adolescent path to the homepage, eval hub, ADHD page, autism page, and new-client guide.
- **Action 5:** Confirm analytics events are firing for each pathway CTA (specialty inquiry, diagnostic inquiry, child eval, child therapy, pediatric medication, masking inventory start/completion, scheduler click).

### Days 31–60
- **Action 6:** Upgrade `/blog/clinical/what-is-pda-profile/` into the single hybrid educational + evaluation booking destination. Keep the informational sections intact, add an evaluation-inquiry section below them, and retain the FAQ schema and cross-links needed for adult-autism/PDA intent. Do not create a competing PDA specialty route.
- **Action 7:** Establish a consistent structure across the consolidated specialty evaluation set only: `/specialties/psychoeducational-evaluations/` plus one lightweight documentation page for adoption, guardianship, ESA, and benefits. Each page needs a clear referral question, components, payment path, and next action; no separate full-content pages for the thin specialty variants.
- **Action 8:** Integrate adult high-masking content into `/services/adhd-testing/` and `/services/autism-testing/` distinctly — do not copy the same section verbatim between them.
- **Action 9:** Build the masking-to-evaluation funnel: inventory → interpretation article → adult eval page → intake CTA.
- **Action 10:** CPT post answer-first revision (see Priority 3 above).
- **Action 11:** Differentiate child eval, child therapy, and pediatric medication management page content (see Priority 4 above).

### Days 61–90
- **Action 12:** Pediatric informational blog cluster — 6 posts, one primary question each, one service-page link each. Defer until post-launch.
- **Action 13:** Cannibalization audit — after Priority 0 redirects are live, run a fresh query-plus-page check for any remaining overlaps.
- **Action 14:** Clinically reviewed pattern-based authority articles (high-masking adult miss, AuDHD vs ADHD, PDA as differential, what makes a specialty eval broader).
- **Action 15:** Local distribution coordinating Lexington address, ages served, eval/therapy/medication distinctions, clinician credentials. Each item answers one question and links to the owner page — not keyword-stuffed.
- **Action 16:** 90-day outcome review by pathway (specialty eval, adult ADHD/autism, pediatric eval, child therapy, pediatric medication, masking inventory, CPT education). Report query + landing page, impressions, clicks, CTR, position, and scheduler clicks per path.

---

## Content Creation Checklist

Before publishing any new page or article:

1. Identify the single primary audience and question.
2. Identify the existing owner page for that intent — do not duplicate its title, H1, or full process copy.
3. Decide whether the content is transactional, informational, provider-specific, or local.
4. If discussing self-pay and insurance, describe differences in scope, authorization, timing, and intended use only. Do not imply different clinical quality.
5. Do not imply that high-masking symptoms, a CAT-Q result, or PDA automatically require self-pay.
6. Do not imply that insurance or Medicaid guarantees coverage.
7. Keep child evaluation, child therapy, and child medication management distinct.
8. Link to the maintained service page for changing operational details (fees, age limits, waitlists, availability).
9. Use 4–5 related resources maximum.
10. Add one clear next step that matches the reader's intent.
11. Measure the landing page and follow-through action after publication.
12. Verify meta description includes Medicaid language for any service that accepts Medicaid.

