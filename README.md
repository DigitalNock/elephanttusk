# Elephant Tusk – Next.js website

The Elephant Tusk single-page site, rebuilt from the original HTML as a **Next.js 14 (App Router) + React** project
with **Tailwind CSS**, **GSAP (ScrollTrigger)** and **Three.js**.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # production
```

Node 18.17+ is required.

## Where things live

| Path | What it is |
| --- | --- |
| `lib/site.js` | **Contact details, WhatsApp number, map location, social links, legal text** – edit here only |
| `app/globals.css` | Tailwind directives + all site styles (colours, layout, responsive rules) |
| `app/page.jsx` | Page – the order of the sections |
| `components/Preloader.jsx` | Counter + rising arch, expands into the hero |
| `components/Navbar.jsx` | Top nav, dropdowns, mobile menu, `NavLink` helper |
| `components/SiteProvider.jsx` | Enquiry pop-up, legal pop-up, menu state (use `useSite()` → `openEnquiry('Residential')`) |
| `components/Hero.jsx` | Scroll-driven 3-slide hero with letter animation |
| `components/About.jsx` | About text, counters, parallax image |
| `components/Concept.jsx` + `lib/conceptFlowers.js` | Horizontal scroll section with the Three.js bougainvillea |
| `components/ArchServices.jsx` | Dome reveal + 3 core services slider |
| `components/Services.jsx` | "What we build" horizontal cards + Three.js wireframe |
| `components/Solutions.jsx` + `lib/solutionSvgs.js` | Supply & Application panels |
| `components/Facts.jsx` | Fun-fact counters |
| `components/Project.jsx` | Featured project video |
| `components/Testimonials.jsx` | Sticky testimonial quotes |
| `components/Contact.jsx` | Quote form + Google map |
| `components/Clients.jsx` | Logo marquee (placeholder client names) |
| `components/Footer.jsx` | Footer, links, legal links |
| `components/FloatingButtons.jsx` | WhatsApp + back-to-top |
| `public/images`, `public/videos` | Images and the project video (pulled out of the original HTML) |

## To do before going live

- **Forms**: both forms (`Contact.jsx` and the enquiry pop-up in `SiteProvider.jsx`) only show a thank-you message.
  Connect them to your API / email service where the `TODO` comments are.
- **Social links**: set real URLs in `lib/site.js` (links stay inactive while they are `'#'`).
- **Clients**: replace the placeholder names and marks in `Clients.jsx`.
- **Video**: `public/videos/project.mp4` is 4.5 MB – compress it or host it on a CDN for faster loads.
