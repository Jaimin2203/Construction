# Aarambh Buildworks — Construction Website

A production-oriented full-stack construction company website built with Next.js App Router, TypeScript, Tailwind CSS, Motion, PostgreSQL and Prisma.

The supplied business name, contact details, project entries and testimonial are clearly marked placeholder content. Replace them with verified company information before launch.

## Included

- Premium responsive homepage with reduced-motion support
- About, services, projects, contact and blog pages
- Static-generated service, project and article detail routes
- Validated inquiry form with honeypot, rate limiting and duplicate protection
- PostgreSQL persistence through Prisma
- Password-hashed admin users and signed HTTP-only sessions
- Protected `/admin` workspace, inquiry list and CSV export
- Data models for services, projects, media, blog, FAQs, SEO, redirects and audit logs
- Dynamic sitemap, robots rules, canonical metadata, Open Graph and JSON-LD
- Cloudinary and SMTP environment placeholders
- Vercel-ready build setup

## Local setup

Requirements: Node.js 24+, npm, and PostgreSQL.

1. Copy `.env.example` to `.env`.
2. Set `DATABASE_URL`, `AUTH_SECRET`, `ADMIN_EMAIL` and `ADMIN_INITIAL_PASSWORD`.
3. Run:

```bash
npm install
npm run db:generate
npm run db:migrate -- --name initial
npm run db:seed
npm run dev
```

Open `http://localhost:3000`. Admin login is at `http://localhost:3000/admin/login`.

Generate a strong auth secret with:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Do not commit `.env` or share the initial administrator password.

## Database

The Prisma schema is at `prisma/schema.prisma`. Create a migration after configuring PostgreSQL:

```bash
npm run db:migrate -- --name initial
```

For Vercel, use a managed PostgreSQL provider with pooled runtime connections and a direct migration URL if required by the provider. Apply migrations in the release workflow with `prisma migrate deploy`.

## Media and email

Cloudinary and SMTP variables are present in `.env.example`. The schema and package setup are ready; connect verified production credentials before enabling admin uploads or notifications. Never expose secrets using `NEXT_PUBLIC_` variables.

## Vercel deployment

1. Push the project to a Git repository.
2. Import it into Vercel.
3. Add every required environment variable for Production and Preview.
4. Provision PostgreSQL and apply `prisma migrate deploy`.
5. Seed the initial administrator once, then remove `ADMIN_INITIAL_PASSWORD` if your operating process does not require it.
6. Set `NEXT_PUBLIC_SITE_URL` to the final HTTPS origin.
7. Configure the custom domain and verify DNS/SSL in Vercel.
8. Verify inquiry creation, admin login, CSV export, canonical URLs, sitemap and robots output.

## Before launch

- Replace the placeholder name, phone, email, address, projects, team and article content.
- Remove the illustrative testimonial or replace it with verified, consented feedback.
- Add the verified map location, social links, logo and favicon.
- Add legal counsel-approved privacy/cookie/terms content.
- Configure Cloudinary upload validation and SMTP notifications.
- Run `npm run lint`, `npm run typecheck` and `npm run build`.
- Test keyboard navigation, mobile devices, all forms and authenticated workflows.
- Run Lighthouse against the deployed origin; performance scores depend on hosting, final media and third-party scripts.

## Architecture

```text
src/app/               Public pages, dynamic routes, API routes and admin
src/components/        Shared UI, forms, navigation and motion primitives
src/lib/               Content fallback, validation, auth and database client
src/generated/prisma/  Generated type-safe Prisma client
prisma/                 Database schema and secure seed script
public/images/          Optimized project-owned visual assets
```

The public UI currently uses realistic local placeholder content so it can build before a database is provisioned. The Prisma schema is the production content source of truth; the next content migration should replace `src/lib/content.ts` reads with published database queries after the production database is configured.


### Enquiry and newsletter email

For project enquiries, create or open your Formspree form and configure its email notification recipient as jayminchahun6667@gmail.com. Set FORMSPREE_FORM_ID to the last segment of the form endpoint (for example, xxxxxxxx from https://formspree.io/f/xxxxxxxx). Add it to the server environment or the ignored .env.local file for local development, then restart Next.js.

When DATABASE_URL is configured, enquiries are also saved to the existing dashboard. If neither channel accepts the enquiry, the form offers a prefilled email draft.

Newsletter signup requests use SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASSWORD and optional SMTP_FROM. Use port 465 for implicit TLS or 587 for STARTTLS.
