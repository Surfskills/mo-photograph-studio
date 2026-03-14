# MO Photography Studios & Events

**"Memories Makes Our Lives"**

Professional photography studio website built with Next.js 14, TypeScript, Tailwind CSS v4, and Nodemailer.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Configure environment
cp .env.example .env.local
# Edit .env.local with your Gmail credentials (see below)

# 3. Run development server
npm run dev
# Open http://localhost:3000
```

---

## 📧 Gmail / Nodemailer Setup

1. Go to **myaccount.google.com**
2. Security → 2-Step Verification → Enable
3. Security → App Passwords → Create new
4. App: **Mail** · Name: **MO Photography Website**
5. Copy the 16-character password
6. Add to `.env.local`:

```env
GMAIL_USER=ojjfred@gmail.com
GMAIL_APP_PASSWORD=xxxx_xxxx_xxxx_xxxx
```

---

## 🗂️ Pages

| Route | Description |
|-------|-------------|
| `/` | Home — Hero, services, portfolio preview, testimonials, CTA |
| `/about` | Studio story, values, location |
| `/services` | All services with pricing |
| `/portfolio` | Full gallery with category filter |
| `/events` | Events photography showcase |
| `/book` | Multi-step booking wizard |
| `/contact` | Contact form + studio info |
| `/api/contact` | POST endpoint — sends email via Nodemailer |
| `/api/booking` | POST endpoint — sends booking via Nodemailer |

---

## 🎨 Design System

- **Primary Gold:** `#E8B84B`
- **Navy Dark:** `#1B2843` / `#0D1826`
- **Display Font:** Playfair Display
- **UI Font:** DM Sans
- **Accent Font:** Bebas Neue

---

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **Forms:** React Hook Form + Zod
- **Email:** Nodemailer → Gmail
- **Icons:** Lucide React

---

## 📦 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Add environment variables in Vercel Dashboard:
- `GMAIL_USER`
- `GMAIL_APP_PASSWORD`
- `NEXT_PUBLIC_SITE_URL`

---

*MO Photography Studios & Events · Mwihoko 160, Muthaiga Gate · 0740754356*
