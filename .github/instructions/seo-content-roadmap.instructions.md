---
applyTo: "**/*.astro, src/content/**, src/data/**"
---

# SEO Content Roadmap Rules

> **Data sources:** Google Search Console query-plus-page exports — 30-day (month) and 12-month (year) windows through December 2026, reconciled with the full Prioritized Redesign Action Plan. Priority 0–4 and Days 1–30 actions were implemented in December 2026. This file now contains the remaining outstanding work.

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

## Cannibalization Reference Table

| Query | Intended owner | Competing page | Month status |
|---|---|---|---|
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

## Remaining Action Items — Days 31–90

### Days 31–60
- **Action 6:** Upgrade `/blog/clinical/what-is-pda-profile/` into the single hybrid educational + evaluation booking destination. Keep the informational sections intact, add an evaluation-inquiry section below them, and retain the FAQ schema and cross-links needed for adult-autism/PDA intent. Do not create a competing PDA specialty route.
- **Action 7:** Establish a consistent structure across the consolidated specialty evaluation set only: `/specialties/psychoeducational-evaluations/` plus one lightweight documentation page for adoption, guardianship, ESA, and benefits. Each page needs a clear referral question, components, payment path, and next action; no separate full-content pages for the thin specialty variants.
- **Action 8:** Integrate adult high-masking content into `/services/adhd-testing/` and `/services/autism-testing/` distinctly — do not copy the same section verbatim between them.
- **Action 9:** Build the masking-to-evaluation funnel: inventory → interpretation article → adult eval page → intake CTA.
- **Action 10:** CPT post answer-first revision — concise definitions at the very top, payer-unit limits explained, one contextual CTA to evaluation-path page.
- **Action 11:** Differentiate child eval, child therapy, and pediatric medication management page content.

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

