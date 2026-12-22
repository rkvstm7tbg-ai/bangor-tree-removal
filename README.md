# Bangor Tree Removal Pros

Lead-generation website for tree services in Bangor, Maine. Built with Next.js App Router and Tailwind CSS so it can deploy on Vercel.

**Domain:** [bangortreeremoval.com](https://bangortreeremoval.com)

## Before launch

1. The site already uses **207-690-5298** for display and `tel:2076905298` for click-to-call. Override with `NEXT_PUBLIC_PHONE_DISPLAY` and `NEXT_PUBLIC_PHONE_TEL` only if the number changes.
2. Every quote form posts to [https://formspree.io/f/mrpkyvow](https://formspree.io/f/mrpkyvow). In Formspree, confirm the notification email and send a test from `/contact`.
3. Point `bangortreeremoval.com` at the Vercel project.
4. Keep “Licensed & Insured” on the site only if the crews doing regulated Maine arborist work are in fact licensed and insured.

Copy `.env.example` to `.env.local` only if you need to override the defaults.

The form fields are: Full Name, Phone, Email, City, Tree Size/Type if known, What do you need done?, and Preferred contact.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run build
npm start
```

## Deploy on Vercel

1. Push this repository to GitHub.
2. Import the repo at [https://vercel.com/new](https://vercel.com/new).
3. Framework preset: Next.js. Build command: `npm run build`. Output: default.
4. Add environment variables only if you need to override the phone number or Formspree form.
5. Add the custom domain `bangortreeremoval.com` and follow Vercel’s DNS instructions.

## Pages

- `/` Homepage
- `/tree-removal-bangor`
- `/tree-trimming-bangor`
- `/stump-grinding-bangor`
- `/emergency-tree-service-bangor`
- `/service-areas`
- `/about`
- `/contact`

Each page has its own title, meta description, heading, body copy, and FAQ. The layout includes LocalBusiness schema. Service pages add Service schema. Pages with FAQs add FAQ schema.

## SEO notes

Titles and descriptions target searches such as “tree removal Bangor ME”, “tree service near me Bangor”, and “emergency tree removal Bangor”. After the domain is live, submit `https://bangortreeremoval.com/sitemap.xml` in Google Search Console.
