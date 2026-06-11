---
name: Photoholic Studio Website
description: High-end cinematic wedding videography website built in Next.js at D:\test\sonu claude code\sonu
type: project
---

Complete website built for Photoholic Studio (premium wedding videography brand).

**Why:** User wanted a luxury cinematic web experience — Apple/Netflix/Awwwards quality — not a basic website.

**Stack:** Next.js 16 (App Router), Tailwind CSS 4, Framer Motion 12, React Hook Form

**Structure:**
- `app/layout.tsx` — Root layout with CustomCursor + Header
- `app/page.tsx` — Imports all 9 sections in order
- `app/sections/` — Hero, FeaturedFilms, Story, Portfolio, WhyUs, Instagram, Testimonials, Process, Contact
- `app/components/` — Header, Footer, CustomCursor
- `app/utils/constants.ts` — All brand data, film data, testimonials, process steps

**Key features delivered:**
- Custom red glowing cursor (dot + trailing ring via Framer Motion)
- Film grain overlay (CSS SVG noise + keyframe animation on body::before)
- Ken Burns effect on hero video (CSS keyframes)
- Scroll-triggered Framer Motion animations on all sections
- Featured Films: hover-to-preview video, fullscreen modal
- Portfolio masonry grid with animated filter tabs (AnimatePresence)
- Testimonials slider with smooth slide transitions
- Process section: 4-step flow with scroll-animated red connecting line
- Premium contact form (React Hook Form + animated success state)
- Instagram horizontal scroll section
- Custom red scrollbar, red text selection

**How to apply:** Dev server: `cd "D:\test\sonu claude code\sonu" && npm run dev` → localhost:3000

**Content to add:** Replace placeholder gradients with actual videos/photos in `/public/videos/` and `/public/images/`
