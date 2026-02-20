# Osekpolo Global Investment Limited — Website

A premium real estate website built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, and **GSAP**.

---

## 🚀 GETTING STARTED

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation
```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

### Deploy to Vercel
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

---

## 📁 FOLDER STRUCTURE

```
src/
├── app/                          # All pages (Next.js App Router)
│   ├── page.tsx                  # Home page
│   ├── about/page.tsx            # About page
│   ├── listings/                 # Property listings
│   │   ├── page.tsx              # All listings
│   │   └── [slug]/page.tsx       # Individual property page
│   ├── projects/                 # Projects
│   │   ├── page.tsx              # All projects
│   │   ├── delivered/page.tsx    # Delivered projects
│   │   └── ongoing/page.tsx      # Ongoing projects
│   ├── blog/                     # Blog
│   │   ├── page.tsx              # Blog listing
│   │   └── [slug]/page.tsx       # Individual blog post
│   ├── contact/page.tsx          # Contact page
│   ├── consultation/page.tsx     # Consultation form page
│   ├── become-a-realtor/page.tsx # Realtor application page
│   ├── faqs/page.tsx             # FAQs page
│   ├── privacy-policy/page.tsx   # Privacy policy
│   ├── layout.tsx                # Root layout (SEO metadata here)
│   └── globals.css               # Global styles
│
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx            # Navigation bar
│   │   └── Footer.tsx            # Footer
│   ├── sections/                 # Homepage sections
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── PropertiesSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── ValuesSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   └── CTAAndBlog.tsx
│   └── ui/
│       ├── PropertyCard.tsx      # Property card component
│       └── ConsultationForm.tsx  # Reusable contact/consultation form
│
└── data/                         ← ⭐ EDIT THESE FILES TO UPDATE CONTENT
    ├── company.ts                # Company details, stats, values
    ├── properties.ts             # Property listings, projects, testimonials, FAQs
    ├── blog.ts                   # Blog posts
    └── navigation.ts             # Navigation menu structure
```

---

## ✏️ HOW TO UPDATE CONTENT

### 1. Company Details
**File:** `src/data/company.ts`

Change:
- Company name, tagline, description
- Contact info (email, phone, address)
- Social media links
- Opening hours
- Founded year
- Stats (clients, projects, etc.)
- Core values
- Vision, mission, philosophy

---

### 2. Property Listings
**File:** `src/data/properties.ts`

**To add a new property:**
Copy an existing property block and change the details:
```ts
{
  id: "prop-007",                   // Unique ID (increment)
  slug: "your-property-slug",       // URL slug — no spaces, use hyphens
  title: "3 Bedroom Apartment",
  type: "Apartment",
  location: "Lekki, Lagos",
  price: "₦25,000,000",
  priceNote: "Flexible Payment",
  status: "available",              // "available" | "sold" | "ongoing"
  featured: true,                   // true = show on homepage
  bedrooms: 3,
  bathrooms: 3,
  area: "180 sqm",
  description: "Your description here...",
  features: ["Feature 1", "Feature 2"],
  images: ["https://your-image-url.com/image.jpg"],
  category: "residential",          // "residential" | "commercial" | "land"
  tag: "New Launch",               // Badge on card
}
```

**To remove a property:** Delete the entire `{...}` block from the array.

**To update property images:** Replace the Unsplash URLs with your own image URLs (hosted on Cloudinary, your server, etc.)

---

### 3. Projects
**File:** `src/data/properties.ts` — scroll to the `projects` array

Same process as properties. Change status to `"delivered"` or `"ongoing"`.

For ongoing projects, set `percentComplete` (0–100) and `completionDate`.

---

### 4. Testimonials
**File:** `src/data/properties.ts` — scroll to the `testimonials` array

Change client names, quotes, titles, and locations.

---

### 5. FAQs
**File:** `src/data/properties.ts` — scroll to the `faqs` array

Add, edit, or remove question/answer pairs.

---

### 6. Blog Posts
**File:** `src/data/blog.ts`

Add new blog posts by adding a new object to the `blogPosts` array.
The `content` field supports basic **bold** with `**text**` and paragraphs separated by blank lines.

---

### 7. Navigation Menu
**File:** `src/data/navigation.ts`

Add, remove, or rename menu items and dropdowns here.

---

### 8. SEO Metadata
**File:** `src/app/layout.tsx`

Update:
- `metadataBase` → your domain
- `openGraph.url` → your domain
- Keywords array

---

### 9. Logo
**File:** `src/components/layout/Navbar.tsx` and `Footer.tsx`

Find the logo placeholder (the "OG" block) and replace with:
```tsx
<Image src="/logo.png" alt="Your Company" width={150} height={50} />
```
Place your logo file at `public/logo.png`.

---

### 10. Hero Background Image/Video
**File:** `src/components/sections/HeroSection.tsx`

Replace the Unsplash URL with your own hero image:
```tsx
src="https://your-cdn.com/your-hero-image.jpg"
```

---

### 11. OG (Social Share) Image
Add your own image at: `public/og-image.jpg` (1200×630px)

---

## 🎨 BRAND COLORS

All brand colors are defined in `tailwind.config.ts`:
```
brand.blue    = #0A2472   (primary blue)
brand.red     = #C8102E   (accent red)
brand.white   = #FFFFFF
```

To change colors, update the hex values in `tailwind.config.ts`.

---

## 📋 CHECKLIST BEFORE GOING LIVE

- [ ] Update all company details in `src/data/company.ts`
- [ ] Add your real property listings in `src/data/properties.ts`
- [ ] Replace placeholder images with your property photos
- [ ] Add your company logo to `public/logo.png`
- [ ] Add OG image to `public/og-image.jpg`
- [ ] Update domain in `src/app/layout.tsx`
- [ ] Update social media links in `src/data/company.ts`
- [ ] Set up form submission (connect to email service or form API)
- [ ] Connect Customer Portal links in `src/data/navigation.ts`
- [ ] Review and update blog posts
- [ ] Update privacy policy with your legal details
- [ ] Deploy to Vercel and set custom domain

---

## 📬 FORM SUBMISSION

The forms currently log to console. To make them send real emails:

**Option A: Formspree (easiest)**
1. Create account at formspree.io
2. Get your form endpoint
3. In `ConsultationForm.tsx`, replace the mock submit with:
```ts
const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(data),
});
```

**Option B: EmailJS**
**Option C: Next.js API Route + NodeMailer**

---

## 🌐 DEPLOYMENT

1. Push to GitHub
2. Connect repo to Vercel (vercel.com)
3. Set custom domain
4. Deploy — that's it!
