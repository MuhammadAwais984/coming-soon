<<<<<<< HEAD
# RHF Pakistan – Coming Soon Page

A fully static, SEO-optimised Next.js "Coming Soon" page for **rhfpakistan.com**.

---

## 🚀 Quick Start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # Static export → /out folder
```

The `/out` folder contains pure HTML/CSS/JS — upload it to any host.

---

## 📦 Deployment Options

### Option A – Vercel (Recommended, free)
1. Push this repo to GitHub
2. Import it at vercel.com
3. Set your custom domain to `rhfpakistan.com`
4. Done — Vercel handles SSL, CDN, and deployment automatically

### Option B – Netlify (free)
1. Push to GitHub → connect at netlify.com
2. Build command: `npm run build`
3. Publish directory: `out`
4. Add custom domain `rhfpakistan.com`

### Option C – cPanel / Shared Hosting
```bash
npm run build
# Upload everything inside /out to your public_html folder
```

---

## 🔧 Customisation Checklist

| Item | File | What to change |
|------|------|----------------|
| Launch date countdown | `app/page.tsx` | `const LAUNCH_DATE = "2025-09-01..."` |
| Email capture logic | `app/page.tsx` | `handleSubmit` function – POST to Mailchimp/ConvertKit/your API |
| Contact email | `app/page.tsx` | `info@rhfpakistan.com` |
| Social links | `app/page.tsx` | Replace `href="#"` with real URLs |
| OG image | `public/og-image.png` | Add a 1200×630 branded image |
| Favicon | `public/favicon.ico` | Replace with your favicon |
| Google Analytics | `app/layout.tsx` | Add your GA4 `<Script>` tag |
| Google Search Console | `app/layout.tsx` | Uncomment `verification` in metadata |
| Schema social links | `app/layout.tsx` | Add real social profile URLs to `sameAs` |
| Sitemap lastmod | `public/sitemap.xml` | Update date |

---

## 🔍 SEO Features Included

- ✅ `<title>` & `<meta description>` optimised for Google
- ✅ Open Graph tags (Facebook, LinkedIn, WhatsApp previews)
- ✅ Twitter Card tags
- ✅ Canonical URL set to `https://rhfpakistan.com`
- ✅ `robots.txt` — allows full crawling so domain builds authority
- ✅ `sitemap.xml` — submit to Google Search Console
- ✅ JSON-LD structured data (Organization + WebSite schemas)
- ✅ `lang="en"` on `<html>`
- ✅ Semantic HTML (`<main>`, `<header>`, `<h1>`, `<form>`)
- ✅ Accessible labels on inputs
- ✅ Google Fonts with `preconnect` for performance
- ✅ Static export = fast page load = better Core Web Vitals

---

## 📊 Analytics

Add Google Analytics 4 to `app/layout.tsx`:

```tsx
import Script from "next/script";

// Inside <head> in layout.tsx:
<Script
  src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"
  strategy="afterInteractive"
/>
<Script id="ga4" strategy="afterInteractive">
  {`
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
  `}
</Script>
```

Replace `G-XXXXXXXXXX` with your real Measurement ID from analytics.google.com.

---

## 📧 Email Capture Integrations

Replace the `handleSubmit` function body in `app/page.tsx`:

### Mailchimp
```js
await fetch(`https://YOUR_DC.api.mailchimp.com/3.0/lists/LIST_ID/members`, {
  method: "POST",
  headers: { Authorization: "apikey YOUR_KEY", "Content-Type": "application/json" },
  body: JSON.stringify({ email_address: email, status: "subscribed" }),
});
```

### ConvertKit
```js
await fetch(`https://api.convertkit.com/v3/forms/FORM_ID/subscribe`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ api_key: "YOUR_KEY", email }),
});
```

### Simple Google Sheets (via Apps Script Web App)
```js
await fetch("YOUR_APPS_SCRIPT_URL", {
  method: "POST",
  body: JSON.stringify({ email }),
});
```
=======
sss# coming-soon
>>>>>>> 327508631185637b15e19ba5d8a4c9c17d07df7a
