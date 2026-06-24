# Aimene Connect

Single-app Next.js version of Aimene Tourisme's digital business card, prepared for free JavaScript hosting on Vercel or Netlify.

## Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- React Icons

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Deploy

### Vercel

1. Import the project into Vercel.
2. Keep the default Next.js settings.
3. Deploy.

### Netlify

1. Import the project into Netlify.
2. Build command: `npm run build`
3. Publish directory: leave empty for Next.js runtime support.
4. Deploy.

## Content Editing

All site content lives in `data/site.ts`:


- contact details
- social links
- business hours

## Important Change

This version does not use Django admin anymore. It is optimized for simple deployment on JavaScript-only hosts.

If you want editing without touching code later, the next step is connecting a hosted CMS such as:

- Sanity
- Supabase
- Firebase
- Notion API
- Airtable

## Notes

- Logo is served from `public/aimene-logo.png`
- Booking requests open a prefilled WhatsApp message
