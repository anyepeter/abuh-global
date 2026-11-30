# ABUH GLOBAL LTD — Website

Marketing website for **ABUH GLOBAL LTD** (People • Products • Possibilities), built with
**Next.js 15 (App Router)**, **Tailwind CSS** and **shadcn/ui**.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start   # production
```

Requires Node.js 18.18+ (Node 20 or 22 recommended).

## Edit the content

All text lives in **`lib/site.ts`**: company facts, services, process steps, FAQs and contact
details. Change it there and every section updates.

## Structure

```
app/
  layout.tsx        fonts (Sora + Inter), SEO metadata
  page.tsx          section order
  globals.css       brand tokens (navy + gold) for shadcn
  icon.svg          favicon
components/
  ui/               shadcn/ui primitives (button, card, badge, accordion, input, textarea, label, sheet, separator)
  site/             page sections (navbar, hero, globe, services, process, ...)
lib/
  site.ts           all website copy
  utils.ts          cn() helper
```

## Shop page (`/shop`)

Products live in **`lib/products.ts`**. The ones there now are **samples**. Replace them with
your real, already-sourced products, then set `SAMPLE_CATALOGUE = false` to remove the yellow notice.

- `price`: a number in XAF, or `null` to show "Price on request"
- `availability`: `"ready"` (ready to ship) or `"order"` (with a `leadTime` such as "3–5 weeks")
- `image`: optional photo path, e.g. `"/products/solar-kit.jpg"` (put the file in `public/products/`)

Customers choose a quantity, and their order opens in WhatsApp addressed to **+852 9711 1217**,
or they can call that number. To change it, edit `shopWhatsapp` and `shopPhoneDisplay` in `lib/site.ts`.

## Contact form

The form needs no server. It checks the fields, then opens WhatsApp with the brief already
written, addressed to +237 671 640 069. To send it by email instead, swap
`handleSubmit` in `components/site/contact.tsx` for a call to a service such as Resend or Formspree.

## Deploy

Push to GitHub and import the repo on [Vercel](https://vercel.com). No environment variables are needed.

## Before going live

- Add a business email address to `lib/site.ts` and the footer if you have one.
- Add real photos, client testimonials and case studies **only once they exist and the clients agree**.
  The business plan asks for written consent before you use any testimonial.
- The site deliberately shows no registration number, share capital or ownership details.
- Add a founder photo in place of the "CD" monogram in `components/site/about.tsx`.
