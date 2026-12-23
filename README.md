# H2 Crew website

React (Vite) frontend + Node.js (Express) backend. Four pages: **Services** (home), **Recruitment**, **Supplemental Caps**, **Contact**. Works on desktop, tablet and phone (with a mobile menu).

## Quick start

Requires Node.js 18.18 or newer.

```bash
npm install
cp .env.example .env      # optional: add SMTP settings to get form emails
npm run dev               # site: http://localhost:5173  (API runs on :3000)
```

## Production

```bash
npm install
npm run build             # builds the React app into /dist
npm start                 # serves site + API on http://localhost:3000 (PORT in .env)
```

One Node process serves both the website and the API, so it can run on any Node host
(Render, Railway, Fly.io, DigitalOcean App Platform, a VPS with PM2, etc.) or with Docker:

```bash
docker build -t h2crew-web .
docker run -p 3000:3000 --env-file .env -v $(pwd)/server/data:/app/server/data h2crew-web
```

## Forms

| Form | Page | API |
| --- | --- | --- |
| "Tell us about your season" | Contact | `POST /api/contact` (name, email required) |
| "Tell us who you need" | Recruitment | `POST /api/quote` (positions, headcount, email required) |

Every submission is:
1. validated on the server,
2. saved as one line in `server/data/submissions.jsonl` (so nothing is lost),
3. emailed to `NOTIFY_TO` (default hello@h2crewagency.com) when SMTP settings are filled in `.env`.

The API is rate-limited (20 requests per 15 minutes per visitor) and has a simple bot trap.
`GET /api/health` returns `{ "ok": true }` for uptime checks.

## Project structure

```
client/                 React app (Vite)
  index.html
  src/
    App.jsx             routes
    site.js             menu items, phone and email (edit here)
    components/         Header (with mobile menu), Footer, Layout, SvgDefs (logo)
    pages/              Services, Recruitment, SupplementalCaps, Contact, NotFound
    hooks/              useSubmitForm (sends forms to the API), usePageTitle
    styles/base.css     global + mobile styles
    styles/pages/*.css  each page's styles, scoped by .pg-<page>
    assets/img/         photos
server/
  index.js              Express: API + serves the built site
  lib/validate.js       form validation
  lib/store.js          saves submissions
  lib/mailer.js         email notifications (nodemailer)
```

## Editing content

Text lives directly in `client/src/pages/*.jsx`. Phone, email and menu items are in `client/src/site.js`
(the Contact page and the call buttons also contain the phone number in text).
Photos are in `client/src/assets/img/` — replace a file with one of the same name to swap a photo.
