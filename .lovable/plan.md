# Adedoyin Juwon Portfolio: Implementation Plan

## 1. Site structure and navigation
Pages: Home `/`, About `/about`, Services `/services`, Projects `/projects`, Project detail `/projects/:slug`, Testimonials `/testimonials`, Contact `/contact`, plus a 404 page.
- Sticky header: name/wordmark, links to the six pages, "Let's Discuss a Project" button; collapses to an accessible mobile menu.
- Footer: "Adedoyin Juwon", page links, LinkedIn and Upwork buttons (no email anywhere).
- Home order: hero (exact heading, subtext, two buttons) → five capability cards → featured projects → short About → "How I Turn Business Problems Into Working Systems" (4 steps) → testimonials → services preview → contact CTA.
- Tools section (interactive, grouped, Hands-on vs Exploring) and Business Value section (no numbers) live on Services; tools preview can also appear on About.

## 2. Reusable component architecture
```text
layout/   SiteHeader, MobileNav, SiteFooter, PageShell, Section, SectionHeading
ui/       Button variants, Badge, TypeLabel, ToolChip, Card, Rating
media/    MediaFrame, ScreenshotGallery (+lightbox), Thumbnail, VimeoEmbed, MediaPlaceholder
home/     Hero, CapabilityCard, ProcessSteps, ContactCTA
projects/ ProjectCard, ProjectGrid, ProjectFilters, ProjectSearch, ProjectDetail, RelatedProjects
services/ ServiceBlock, DevelopingBadge, ToolsExplorer, BusinessValueGrid, ContentGallery
social/   TestimonialCarousel, TestimonialCard, QualityBadges
contact/  ContactForm, FormField, SuccessState
```
All page copy that repeats (services, tools, testimonials, capabilities, process steps) lives in small data files next to the projects file, so pages only compose components.

## 3. One central projects data file
A single typed file holds every project with: slug, title, type label (Client work / Demonstration / Personal project / Learning project / Practical builds / AI sample), filter categories (one or more of the nine), tools, short description, purpose, what I built, key features, honest notes/limitations, featured flag, order, and a media object (thumbnail, screenshots with alt text, optional Vimeo URL).
- Gallery: reads the list, filter chips use the nine categories, search matches title, tools, description and features; filter and search text live in the page URL so results are shareable and survive back/forward.
- Detail pages: one template route looks up the project by slug and renders all fields, gallery, Vimeo and related projects; unknown slug shows a not-found page.
- Home "featured" and the Services link from AI Customer Support to project 6 read the same file.
- Adding a project later = adding one entry. All 13 projects are entered using only the brief's wording; Airtable Operations Systems stays a placeholder; caveats for projects 8, 9, 10, 11, 12 are shown as written.

## 4. Screenshots, video and placeholders
- Images: stored in the project and referenced from the data file; width/height set to stop layout jumps, lazy-loaded below the fold, a lightbox for galleries.
- Vimeo: only rendered when a URL exists; uses a click-to-play poster so the Vimeo player loads only when clicked (keeps pages fast).
- Placeholder: when a project has no media, a clean branded frame reads "Screenshots coming soon" / "Walkthrough video coming soon". No invented thumbnails. You fill media by sending files/URLs and I add them to the entry.
- Portrait: placeholder frame on Home/About until you upload it.
- Football & Entertainment: small visual gallery, placeholders until you supply stills (TikTok links optional, only if you provide them).

## 5. Frontend and backend architecture
- Frontend: the existing React + TanStack Start setup with Tailwind; server-rendered pages for good SEO; design tokens for navy/charcoal, soft grey and one accent.
- Backend: Lovable Cloud, used only for storing contact submissions. Everything else is static content from data files, so no database is needed for projects.

## 6. Contact form: secure delivery and storage
Flow:
```text
Browser form → server-side handler → validate + honeypot + rate limit
            → save row in contact_submissions → send notification email to owner
            → success message
```
- Your Gmail address is kept only in server code/secret settings, never sent to the browser or shown on the page.
- Fields: Name, Email, Company, Project type, Budget range (optional), Message; validated in the browser and again on the server with length limits.
- Spam: hidden honeypot field plus a simple per-visitor rate limit; submissions failing these are dropped silently.
- Storage: one table, visitors can only submit, never read. You view entries in Cloud → Database → contact_submissions.
- Email delivery (choose one, see Requirements):
  a. Lovable's built-in app emails: needs a domain you own (e.g. adedoyinjuwon.com) verified for sending; the email arrives at your Gmail from notify@yourdomain. Gmail itself cannot be the sending domain.
  b. A third-party service such as Resend with its own verified domain or Formspree-style relay, if you prefer.
- Until email is verified, submissions are still stored so no lead is lost.

## 7. SEO, responsive, accessibility, performance
- SEO: unique title/description/social tags per page and per project ("Adedoyin Juwon" in each), natural use of the listed keywords, Person structured data, sitemap and robots file, clean URLs, social share image once a portrait/brand graphic exists.
- Responsive: mobile-first layouts, mobile menu, card grids reflow 1/2/3 columns, filter chips scroll horizontally on small screens.
- Accessibility: WCAG AA contrast on dark background, visible focus, keyboard-operable menu, filters, carousel and lightbox, labelled form fields with clear errors, reduced-motion respected, alt text for every image.
- Performance: no stock images, lazy media, click-to-load Vimeo, minimal animation library use, optimised image sizes.

## 8. Services, accounts and credentials needed from you
- Lovable Cloud: enabled by me, no account needed.
- A domain you own (for sending emails and ideally the site address); paid Lovable plan for built-in app emails.
- Portrait photo, project screenshots, Vimeo URL(s), TikTok stills.
- Optional: Resend/Formspree account if you choose that route instead.

## 9. Limitations, credit-heavy work and risks
- Credit-heavy: building 13 detail entries and many custom sections, image generation (avoided: no generated images unless you ask), repeated visual revisions.
- Email cannot send until a domain is verified; DNS changes can take up to 72 hours.
- Every Lovable app email includes an unsubscribe footer that cannot be removed.
- Many projects will show placeholders at launch until media arrives.
- Vimeo videos must be set to allow embedding on your domain.
- Carousel must stay accessible (pause/controls) or use static cards on mobile.

## 10. Development phases
1. Foundation: design tokens, fonts, layout shell, header/mobile menu, footer, SEO defaults, data files (projects, services, tools, testimonials).
2. Home and About: all Home sections in brief order, About copy, education and experience, portrait placeholder.
3. Projects: gallery with filters + search in URL, cards, detail page template, media components and placeholders, all 13 entries.
4. Services, Tools, Business Value, Testimonials page and qualities badges, AI Content and Social galleries.
5. Contact: enable Cloud, submissions table, server handler with validation, honeypot, rate limit; then email notifications once the domain is ready; test submission verified end to end.
6. Polish: accessibility and responsive pass, per-page SEO, sitemap, performance check, publish.

## Technical details
- Routes: TanStack file routes (`about.tsx`, `services.tsx`, `projects.index.tsx`, `projects.$slug.tsx`, `testimonials.tsx`, `contact.tsx`), each with its own head().
- Data: `src/data/projects.ts` with a `Project` type and zod-free typed constants; search/filter via validated URL search params.
- Contact: server route with zod validation, insert via server client into `contact_submissions` (RLS on, no public read), owner template sent with idempotency key from submission id; owner address stored as a server secret.
- Media: `.asset.json` pointers for uploaded images; Vimeo via iframe with `loading="lazy"` after click.
