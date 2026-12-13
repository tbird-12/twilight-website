---
applyTo: "src/content/**"
---

## Content Collection Rules

### Required Frontmatter
Every blog post must have all of these fields:

```yaml
---
title: "Post Title Here"
description: "One or two sentence summary for SEO and card previews."
pubDate: 2026-04-20
category: announcements
author: "Twilight Psychology Team"
draft: true
---
```

### Field Rules
- `title` — sentence case, descriptive, under 70 characters
- `description` — under 160 characters, no trailing period, no repetition of `title`
- `pubDate` — format `YYYY-MM-DD` (no quotes needed in YAML)
- `category` — must be exactly one of: `billing` | `insurance` | `clinical` | `business` | `announcements`
- `author` — use `"Twilight Psychology Team"` unless a specific clinician authored it
- `draft: true` — always set while authoring; flip to `false` only when ready to publish
- `updatedDate` — optional; add when substantially revising published content
- `tags` — optional array of lowercase, kebab-case strings

### File Naming
- File name becomes the URL slug: `new-client-faq.md` → `/blog/new-client-faq`
- Use kebab-case only: lowercase letters, hyphens, no underscores or spaces
- Place in the subfolder matching `category`: `src/content/blog/announcements/post-name.md`

### Content Style
- Use MDX (`.mdx`) only if you need interactive components embedded in the post; otherwise use plain Markdown (`.md`)
- Headings start at `##` (H2) — the post `title` renders as H1 in the layout
- Do not embed raw HTML unless absolutely necessary

### Related Resources Section
Each blog post should end with a `## Related resources` section (title case is fine but lowercase is preferred). Keep it to **4–5 links maximum**. Prioritise the most directly relevant service or specialty page, then 1–2 closely related blog posts, then a practical resource (FAQ, waitlist, new client guide). Do not cross-link to every tangentially related page — trim to the links a reader would plausibly want after finishing the post.

### Search Intent Separation
- A blog post must answer one primary informational intent; do not use it as a duplicate landing page for the same transactional service phrase.
- Service and specialty pages own local service queries such as "ADHD testing in Lexington, KY." Blog posts should own adjacent questions such as "what happens during ADHD testing?" or "when should an adult consider an ADHD evaluation?"
- Summarize the service briefly, then answer the informational question in depth and link to the canonical service page with one descriptive internal link.
- Before assigning a `seoTitle`, `title`, or H2-driven core phrase, check existing service, specialty, clinician, and blog pages. If the intent already has an owner, narrow the proposed post or improve the owner instead of creating keyword overlap.
- Do not repeat the complete service-page copy for eligibility, insurance, availability, or scheduling. Link to the maintained service or resource page so current operational details have one source of truth.
