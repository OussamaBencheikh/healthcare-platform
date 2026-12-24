# CareLink Santé

CareLink Santé is a French/Arabic healthcare platform prototype built with Next.js.
It provides a public marketing interface and clearly labeled demo screens.

Login, registration, HomeCare search and Academy courses are not backend features yet.

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
npm test
```

## Configuration

Copy `.env.example` to `.env.local` for local configuration.

- Variables prefixed with `NEXT_PUBLIC_` are browser-visible.
- Database URLs, session secrets and credential-provider secrets must remain server-only.
- Do not store passwords or patient data in `localStorage` or `sessionStorage`.
- Set `NEXT_PUBLIC_SITE_URL` to the real HTTPS production origin before deployment.
- The local development fallback is `http://localhost:3000`.

## Project structure

- `app/`: Next.js App Router routes and layouts.
- `components/`: reusable UI and page components.
- `lib/`: shared locale and translation utilities.
- `public/`: static assets.

## Architecture

- Next.js App Router owns layouts and server-generated metadata.
- `components/pages/` contains route-level page components.
- `components/ui/` contains shared presentation primitives.
- `lib/translations.ts` is the shared FR/AR translation source.
- `lib/useLocale.ts` manages only the locale preference.
- `lib/authValidation.ts` contains shared demo form validation logic.

French and Arabic routes use the same URL. RTL/LTR is applied from
`CareLinkLayout` after reading the locale preference.

## Automated tests

The test suite uses the Node.js built-in test runner and a locally started
Next.js production server. It does not require browser or E2E dependencies.

```bash
npm test
```

Tests cover locale resolution, translation key parity, demo form classification,
main routes, navigation links, robots/sitemap output, account-route noindex
metadata, rendered titles/canonicals/H1 structure, known internal links,
skip-link targeting and baseline HTTP security headers.

## Testing and SEO

- Public routes have route-specific titles, descriptions and canonical URLs.
- `/login` and `/register` use `noindex, follow`.
- `robots.txt` disallows account routes and references `sitemap.xml`.
- `/sitemap.xml` contains public routes only.
- Set `NEXT_PUBLIC_SITE_URL` to the canonical deployed HTTPS origin.

## Future backend architecture

The following capabilities require an independently reviewed backend:

- Session-based authentication and secure password recovery.
- Patient, family, professional and administrator authorization.
- Independent professional credential verification.
- Consent capture and withdrawal.
- Restricted patient records and audit logging.
- Private document storage with signed, short-lived access.
- Data retention and deletion workflows.
- API validation, CSRF protection and rate limiting.

## Current boundaries

The project does not implement authentication, authorization, databases, payments,
medical records, professional verification, secure file storage or audit logging.
Those features require a separately reviewed backend and data architecture.
