# Adedoyin Juwon Portfolio: Revised Implementation Plan

## 0. Confirmed project environment
Checked in the project files:
- Framework: React 19 with TanStack Start 1.168 (server rendering + server routes/functions) and TanStack Router 1.170 with file-based routes in `src/routes/`.
- Build tool: Vite 8 through `@lovable.dev/vite-tanstack-config`, which bundles Tailwind v4, path aliases and Nitro. Nitro builds the server for a Cloudflare Worker target by default.
- Server side: a custom server entry (`src/server.ts`) exists; server routes and server functions are available. No backend or database is connected yet.
- Already installed and reusable: Tailwind 4, shadcn/Radix UI pieces, embla carousel, react-hook-form, zod, lucide icons, vitest. No extra UI packages are needed.

## 1. Portability: GitHub export and Netlify hosting
- Code exports to GitHub through Git sync (a new private repository) and is standard open-source code.
- To host on Netlify, the build target changes from Cloudflare to Netlify (Nitro supports a Netlify preset); the Lovable Vite wrapper is a normal npm package and keeps working, or can be replaced by the plain TanStack Start + Tailwind Vite plugins. Netlify environment variables replace Lovable secrets.
- Static content (all pages, projects, services, tools, testimonials) has no platform dependency.
- Lovable Cloud dependencies, the only things needing attention when moving:
  - Contact submissions table. Plan: the form inserts using only the public (publishable) key with an insert-only rule, so the same code works from Netlify. The database itself stays on Lovable Cloud; moving it to your own Supabase later means recreating one table and changing two environment variables.
  - Email sending. Lovable's built-in app emails rely on Lovable's hosting key; I can't confirm they work from Netlify. For portability, plan uses Resend (free tier) from the server route with an API key stored as a secret, which works identically on Lovable and Netlify.
- Media uploaded as Lovable assets are served from a CDN URL; for full independence, images can instead be committed under `public/` (recommended here, since files are small screenshots).

## 2. Content model: static and data-driven
Only the contact form uses a database. Everything else lives in typed data files:
`projects`, `services`, `tools`, `testimonials`, `capabilities`, `process-steps`, `content-gallery`, `site` (name, links, SEO defaults).
Adding a project = adding one entry; cards, filters, search, featured section and detail page update automatically.

## 3. Site structure and navigation
Pages: Home `/`, About `/about`, Services `/services`, Projects `/projects`, Project detail `/projects/:slug`, Testimonials `/testimonials`, Contact `/contact`, 404.
- Sticky header with the six pages and "Let's Discuss a Project"; accessible mobile menu.
- Footer: "Adedoyin Juwon", page links, LinkedIn and Upwork buttons. No email address anywhere.
- Home order (as briefed): hero (exact heading, subtext, "Explore My Work", "Let's Discuss a Project") → five capability cards → featured projects → short About → "How I Turn Business Problems Into Working Systems" (4 steps) → testimonials → services preview → contact CTA.

## 4. Component architecture
```text
layout/   SiteHeader, MobileNav, SiteFooter, Section, SectionHeading
ui/       Button variants, Badge, TypeLabel, ToolChip, Rating
media/    MediaFrame, ScreenshotGallery (+lightbox), VimeoEmbed (click-to-play), MediaPlaceholder
home/     Hero, CapabilityCard, ProcessSteps, ContactCTA
projects/ ProjectCard, ProjectFilters, ProjectSearch, ProjectDetail, ProjectFacts, ProjectCTA, RelatedProjects
services/ ServiceBlock, ExploringBadge, ToolsExplorer, BusinessValueGrid, ContentGallery
social/   TestimonialCarousel, TestimonialCard, QualityBadges
contact/  ContactForm, FormField, SuccessState, ErrorState
```

## 5. Projects
Each entry: slug, title, type label, filter categories, tools, short description, purpose, what I built, key features, limitations/notes, featured flag, media (thumbnail, screenshots with alt text, optional Vimeo URL).
- Type labels: Client work, Demonstration, Personal project, Learning project, Practical builds, AI sample — each with its own visual style.
- Wording, classifications and limitations copied exactly from the brief, including: Airtable Operations Systems as a placeholder; Home Care (plan-limited testing, no dashboard); Diamond Inventory (demonstration, not production; automations not fully tested); GoHighLevel (no public launch or paying clients implied); AI school ad (not commissioned or published by a school); AI agency demo (not commissioned by a brand); n8n lead project (no Facebook leads or deduplication); Football & Entertainment (small gallery, no disclaimers).
- monday.com CRM Workflow System (Client work) detail page includes the full scope you supplied: Deals connected with Markets through board relationships, Market Overview data synchronisation via mirrored data, status tracking (Pass, Missing, Expired), business-rule notifications, custom fields, automations, KPI dashboards, and resolving workflow conflicts with monday.com Support. The client is described generically ("a client's monday.com CRM workspace"); any internal workspace or client name is not shown, per your rule against naming client businesses.
- Gallery: nine filter chips from the brief plus "All", search across title, tools, description and features; filter and search kept in the page address.
- Detail pages (conversion-focused): type label and tools at top, overview, problem/purpose, what I built, key features, honest limitations, media gallery and Vimeo, "Discuss a similar project" CTA that opens Contact with the project type pre-selected, related projects, per-project SEO tags.
- Placeholders: clean branded frame ("Screenshots coming soon" / "Walkthrough video coming soon") wherever media isn't supplied. No invented thumbnails, links or videos.

## 6. Services and tools
- Services A–G with one-line business value; C links to the n8n support project; D (Vapi, ElevenLabs) and G (YouTube, exact sentence) carry an "Exploring / developing" badge with no production claims.
- AI Content Creation (E) is a prominent full-width section with its own gallery for sample advertisements, AI videos and content demonstrations; every item labelled sample, demonstration or personal content. Placeholders until you supply media.
- Social Media & Content Operations (F) gets its own visual gallery.
- Tools explorer: category tabs; within each, two clearly separated groups, "Hands-on" (solid chips) and "Exploring" (outlined chips with label). Salesforce and SmartSuite appear as hands-on knowledge with a note "not client implementations"; Vapi and ElevenLabs only under Exploring. None appear in client-work framing.
- Business Value grid: nine benefits, no numbers.

## 7. Testimonials
Three testimonials verbatim with 5.0/5 and dates where given, no names or logos; cards on mobile, carousel with manual controls (no autoplay) on wider screens. Separate endorsed-qualities badge row.

## 8. Contact form
```text
Browser → server route: validate (zod), honeypot, rate limit
        → insert row into contact_submissions
        → send notification to owner via Resend
        → only then return success → success message shown
Any failure → clear error message, form keeps the text
```
- Destination address stored only as a server secret; never in page code or HTML.
- Fields: Name, Email, Company, Project type, Budget range (optional), Message.
- Storage: one table, visitors can insert only, never read. You view entries in Cloud → Database → contact_submissions.
- End-to-end test before sign-off: submit through the live preview form, confirm the row exists, confirm the email arrived, then delete only the test row.

## 9. SEO, responsive, accessibility, performance
- SEO: unique titles/descriptions/social tags per page and project with "Adedoyin Juwon", natural use of the listed keywords, Person structured data, sitemap, robots.
- Responsive: mobile-first, mobile menu, 1/2/3-column grids, scrollable filter chips.
- Accessibility: AA contrast on dark navy, visible focus, keyboard-operable menu, tabs, filters, carousel and lightbox, labelled fields and errors, reduced-motion respected, alt text everywhere.
- Performance and lightness: no stock or AI-generated images, CSS-only subtle animation, lazy images with fixed sizes, Vimeo loaded only on click, no paid services beyond optional Resend free tier.

## 10. Remaining dependencies (from you)
1. Resend account (free) and its API key added in Project Settings → Secrets. Without your own domain, Resend can send only to the address that owns the account, so create the account with your destination Gmail; with a domain later, nothing else changes.
2. Portrait photo.
3. Screenshots / thumbnails per project, Vimeo URL for project 6 (and any others), stills for TikTok and AI content galleries.
4. Netlify account later, only if you host outside Lovable.

## 11. Development phases and expected credit usage
1. Foundation: tokens, fonts, layout, header/mobile menu, footer, SEO defaults, all data files. Medium.
2. Home and About. Medium.
3. Projects gallery, filters/search, detail template, media components, all 13 entries. Highest — largest amount of content and logic.
4. Services (incl. AI Content and Social galleries), Tools explorer, Business Value, Testimonials. High — many custom sections.
5. Contact: Cloud table, server route, Resend, validation, honeypot, rate limit, end-to-end test. Medium; setup is small but testing and any email troubleshooting add rounds.
6. Polish: accessibility, responsive and SEO pass, sitemap, Netlify build notes. Low–medium.
Credit risks: repeated visual revisions, adding media in many small batches (batch them), and email troubleshooting.

## Technical details
- Routes: `about.tsx`, `services.tsx`, `projects.index.tsx`, `projects.$slug.tsx` (loader throws notFound for unknown slug), `testimonials.tsx`, `contact.tsx`, each with head().
- Search params validated with zod for `category` and `q`.
- Contact: server route `/api/contact` using zod; Supabase client with publishable key; RLS insert-only policy for anon, no select; Resend REST call via fetch with `RESEND_API_KEY` and `CONTACT_TO_EMAIL` secrets; success JSON returned only after both succeed (insert failure → error; email failure → error but row kept and logged).
- Netlify: set Nitro preset `netlify` in vite config `nitro` options at export time; env vars `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `RESEND_API_KEY`, `CONTACT_TO_EMAIL`.
