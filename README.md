# Aria Ts Website

Production-ready marketing website for a small app development business using Next.js App Router and Tailwind CSS.

## Tech Stack

- Next.js (App Router, JavaScript)
- React
- Tailwind CSS

## Routes

- `/` Home
- `/services`
- `/contact`
- `/privacy`
- `/terms`
- `/about`
- `/faq`
- `/sitemap.xml`
- `/robots.txt`

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Start development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Run production server:

```bash
npm start
```

## Environment Variable

Set `NEXT_PUBLIC_SITE_URL` for canonical URLs and sitemap host:

```bash
NEXT_PUBLIC_SITE_URL=https://www.ariats.dev
```

If omitted, the app falls back to the default value in `config/site.js`.
