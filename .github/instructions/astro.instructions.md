---
applyTo: "**/*.astro"
---

## Astro Component Rules

### Props
Always define `interface Props { ... }` in the frontmatter for any component that accepts props. Destructure from `Astro.props`:
```astro
---
interface Props {
  title: string;
  description?: string;
}
const { title, description = "Default" } = Astro.props;
---
```

### Layouts
- Pages extend `Layout.astro` (pass `title`, `description`, `canonical`)
- Blog posts extend `BlogLayout.astro`
- Never create a page without a layout

### Images
- Use `<Image>` from `astro:assets` for all non-SVG images — never raw `<img>` tags
- SVGs may be imported with `?raw` and inlined for icon use
- Provide `alt` text for every image

### Hydration Directives
- `client:visible` — default for any interactive component not immediately visible
- `client:load` — only for above-the-fold components (Header, ThemeToggle)
- `is:inline` — only for the theme initialization `<script>` in `<head>` to prevent FOUC
- Never use `client:only`

### Wrapper Components
When bridging a React component into an Astro page:
1. Import the Preact component in the wrapper's frontmatter
2. Pass only serializable props (primitives, plain arrays, plain objects — no functions, classes, Maps)
3. Apply the `client:*` directive on the Preact component element
4. Put data-fetching/transformation logic in the frontmatter, not JSX

### Content Collections
```ts
import { getCollection } from "astro:content";
const posts = (await getCollection("blog", (p) => !p.data.draft))
  .sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
```
Always filter drafts and sort by `pubDate` descending.

### Schema Markup
Use `<Schema />` component from `~/components/Schema.astro` for structured data on service/provider pages.

---

## SEO Standards (audited and resolved — do not re-flag these)

These conventions have been reviewed and applied across all pages. Do not suggest changes that contradict them.

### Title Tags
- Target ≤60 chars. Up to 65 is acceptable when content cannot be trimmed further.
- Always include a geographic qualifier (`KY` or `in Kentucky`) for service and specialty pages.
- Brand suffix is always `| Twilight Psychology` (never `| Twilight Psychology PLLC`).
- Confirmed titles (do not rewrite):
  - Home: `Psychoeducational Evaluations & Psychological Testing in KY | Twilight Psychology`
  - Services hub: `Psychological Services | Twilight Psychology`
  - ADHD Testing: `ADHD Testing KY | Twilight Psychology`
  - Autism Testing: `Autism Testing KY | Twilight Psychology`
  - Personality Evaluations: `Personality Evaluations KY | Twilight Psychology` (not "Personality Disorder Evaluations")
  - Medication Management: `Medication Management in KY | Twilight Psychology`
  - Therapy hub: `Therapy in Kentucky | Neurodivergent, ADHD & Group Therapy`
  - Therapy clinicians: `Kentucky Therapists for Neurodivergence | Twilight Psychology`
  - Group Therapy: `Group Therapy in Lexington, KY | Twilight Psychology`
  - Psychological Evaluations: `Psychological Evaluations Lexington KY | Twilight Psychology`
  - Psychoeducational: `Psychoeducational & 2E Evaluations KY | Twilight Psychology`
  - ESA Evaluations: `Emotional Support Animal Evaluations KY | Twilight Psychology` (full name, not abbreviation only)
  - Guardianship: `Guardianship Evaluations | Twilight Psychology`
  - Blog: `Clinical Resources & Updates | Twilight Psychology`
  - Fees: `Service Fees & Rates | Twilight Psychology`

### Meta Descriptions
- Target 140–160 chars.
- Must be action-oriented and include a geographic reference for service pages.
- Do not use generic phrases like "We provide comprehensive services tailored to your unique needs."

### Page Subtitles (`subtitle` prop on `PageHeroWrapper`)
- Must name the specific service, condition, or action — no filler openers like "Thoughtful," "We provide," or "Ensuring seamless."
- Must be clear within the first 1–2 sentences.
- Confirmed subtitles (do not rewrite):
  - Services hub: "We provide comprehensive psychological services tailored to your unique needs and are often covered by health insurance, including psychological evaluations, therapy, and medication management."
  - Medication Management: "Measured and supportive psychiatric care led by our specialized Nurse Practitioner."
  - Locations: "Twilight Psychology is located in Lexington, KY, with dedicated spaces for psychological evaluations, therapy, and medication management."
  - Adoption Evaluations: "Comprehensive, agency-ready evaluations for prospective adoptive parents who want a process led with compassion and clinical credibility. We support domestic and international adoptions..."
  - Insurances Accepted: "We accept most major insurance plans for covered mental health diagnoses, including Aetna, Cigna, UHC, Anthem, Medicaid, and Medicare."
  - About / Mission: "The principles that guide our clinical practice, our providers, and your care." (intentionally broad — approved by owner)

### Routing
- Specialty pages live at `/specialties/` (correct spelling). Never use `/specialities/` (misspelling — corrected sitewide in May 2026).

### Search Intent Ownership
- Give every indexable URL one primary search intent and one core phrase. Do not create or revise service, specialty, blog, and clinician URLs to compete for the same phrase and geography.
- Service and specialty pages own transactional phrases: the service, primary geography, eligibility, availability, insurance/payment path, and the action to start care.
- Blog posts own informational questions around that service: what it is, signs and symptoms, what to expect, comparisons, and decision guidance. Link to the service page instead of repeating its complete transactional copy.
- Clinician pages own provider-specific intent: credentials, age ranges, conditions treated, modalities, license states, insurance participation, and clinician-specific availability. Do not use them to duplicate a service landing page.
- Before adding a core phrase to a page, identify the existing page that owns it. Update that owner and link related pages with distinct anchor text rather than creating a near-duplicate URL.
- When changing an established page's primary intent, verify existing internal links, blog links, schema `name` and keywords, title, H1, description, and any legacy URL redirects remain aligned.

### Messaging Conventions
- Turnaround for self-pay evaluations: **7 days** from intake to report delivery.
- Self-pay waitlist: **3 weeks**.
- The practice is **neuro-affirming** and serves **neurodivergent** individuals — this should be reflected in page copy.
- "Personality Evaluations" is the correct term (not "Personality Disorder Evaluations") — applies to titles, descriptions, and hero text.
- For `src/pages/resources/insurances-accepted.astro`, preserve the current dark-mode UX: insurance logo cards stay on a light neutral surface with high-contrast dark text so carrier logos remain readable. Do not restyle that page to use dark cards or low-contrast muted text in dark mode.

---

## Accessibility Requirements

### Phone and booking CTA links
All `<a href="tel:...">` links **must** include an `aria-label` that names the action and the context (which service/page it refers to). Never rely on visible text alone for phone links — screen readers announce the raw tel: URI without the label:
```astro
<a href={`tel:${PHONE_NUMBER}`}
   aria-label="Call Twilight Psychology to schedule an ADHD evaluation">
  Contact Our Office
</a>
```
Booking CTAs (links to the scheduler widget) similarly need descriptive `aria-label` when the visible text is generic (e.g., "Book Evaluation").

### Service schema on every service page
Every page under `src/pages/services/` must pass a `Service` structured-data block via `<Schema slot="page-schema">`. See `src/pages/services/autism-testing.astro` for the canonical pattern. Missing schema on a service page is a bug to fix, not an optional improvement.

### `prefers-reduced-motion`
`AnimatedSection` and any custom animation must respect `prefers-reduced-motion`. If you add new animation logic outside `AnimatedSection`, add the media query guard:
```css
@media (prefers-reduced-motion: reduce) {
  /* disable or collapse the animation */
}
```

### Image alt text
- `<Image>` from `astro:assets`: always provide a meaningful `alt` (describe content, not "image of...").
- Decorative images: `alt=""` with `role="presentation"`.
- Never omit `alt` — the build will warn, but treat it as a blocker.

