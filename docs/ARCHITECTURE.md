# Architecture and delivery plan

## Sitemap

- `/` — marketing homepage and quotation form
- `/about` — story, mission, values, process and quality
- `/services` and `/services/[slug]` — index and SEO service pages
- `/projects` and `/projects/[slug]` — portfolio and case studies
- `/blog` and `/blog/[slug]` — insight index and articles
- `/contact` — contact details and inquiry form
- `/admin` — authenticated dashboard
- `/admin/inquiries` — lead management and CSV export
- `/admin/services`, `/projects`, `/blog`, `/media`, `/seo`, `/settings` — management modules

## Design system

- Direction: editorial architecture journal with a practical construction layer
- Palette: near-black, warm paper, construction amber and restrained gray
- Typography: Georgia display serif plus system sans for fast, stable body rendering
- Motion: viewport reveal and hover depth; respects `prefers-reduced-motion`
- Layout: 1180px content shell, generous rhythm and dense mobile-safe controls

## Trust and content policy

No invented certification, award, client name or rating is presented as fact. Placeholder identity and testimonial content are labelled. Production structured data must be updated only with verified information.

## Security model

- Server-side Zod validation
- Password hashing with bcrypt
- Signed, HTTP-only, SameSite admin sessions
- Route protection at the Next.js proxy layer
- Inquiry rate limiting, honeypot and duplicate detection
- IP values stored only as salted hashes
- Server-only database and service credentials
- CSV export independently verifies authentication

For multi-instance production rate limiting, replace the in-memory limiter with Redis/KV. Add CSRF tokens if the application expands beyond same-origin JSON and strict SameSite session flows.

## External services needed for production

- Managed PostgreSQL
- Vercel account and project
- Cloudinary account for managed uploads
- Transactional SMTP provider for inquiry notifications and password reset
- Domain registrar/DNS access

These require account authorization and cannot be truthfully marked deployed until credentials, migrations and the public URL are verified.

