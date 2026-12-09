'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { ROUTES } from '@/lib/routes';
import { SITE } from '@/lib/site';
import { useSite } from '../SiteProvider';

/* ===== PAGE CONTENT: edit text here ===== */
// residential project photos: replace with real project images (same sizes or any landscape photo)
const GALLERY = [
  { src: '/images/hero/hero-1.webp', alt: 'Contemporary villa exterior with landscaped garden' },
  { src: '/images/hero/hero-3.webp', alt: 'Living room with cove lighting and marble flooring' },
  { src: '/images/service-interiors.webp', alt: 'Bright living room with timber floor' },
  { src: '/images/what-we-build/marble-granite-and-tiles.webp', alt: 'Living room finished in Italian-style marble' },
  { src: '/images/what-we-build/furniture.webp', alt: 'Living room with made-to-measure furniture' },
  { src: '/images/place-to-build/interior.webp', alt: 'Living and dining room with panelled TV wall' },
  { src: '/images/what-we-build/interiors.webp', alt: 'Open living area with curved feature wall' },
];

const ROOMS = [
  { name: 'Living & Dining', text: 'Feature walls, ceilings, lighting and stone floors that set the tone for the home.' },
  { name: 'Kitchen', text: 'Modular kitchens with granite or quartz counters, tiled dados and smart storage.' },
  { name: 'Bedrooms', text: 'Wardrobes, beds, study corners and soft, calm finishes.' },
  { name: 'Bathrooms', text: 'Waterproofed, tiled and fitted, with glass shower partitions.' },
  { name: 'Pooja Room', text: 'Marble, carved panels and warm lighting for a quiet corner.' },
  { name: 'Balconies & Utility', text: 'Durable flooring, storage and finishes that handle Bengaluru weather.' },
];

const STEPS = [
  { t: 'Meet & visit', d: 'We listen to how you live, visit the site and take measurements.' },
  { t: 'Design & estimate', d: 'Layouts, 3D views and a written quotation, confirmed before work begins.' },
  { t: 'Choose materials', d: 'Pick your marble, granite, tiles, laminates and paint with our team.' },
  { t: 'Build & finish', d: 'Our own fitters, carpenters and painters work to one shared schedule.' },
  { t: 'Hand over', d: 'A room-by-room walkthrough, snag fixes, then the keys back to you.' },
];

const WHY = [
  { t: 'One team, one contact', d: 'Design, stone, carpentry and paint under one roof. No hand-offs, no finger-pointing.' },
  { t: 'Crews on our payroll', d: 'The people who fit your home work for us, so quality stays consistent.' },
  { t: 'Material and labour together', d: 'We supply what we install, so there is one budget and one answer for every detail.' },
  { t: 'Clear paperwork', d: 'Written quotations and agreed payment milestones in your work order.' },
];

const FAQS = [
  {
    q: 'Do you handle only interiors, or full construction too?',
    a: 'Both. We can take a home from plan to finish, or come in for interiors, stone and tiles, furniture, paint or glass work on their own.',
  },
  {
    q: 'How is the price worked out?',
    a: 'After the site visit we share a detailed quotation based on your rooms, materials and finishes. It is an estimate until confirmed in writing before work begins.',
  },
  {
    q: 'How long does a home take?',
    a: 'It depends on the scope, site access, approvals and material availability. You get a schedule at the start and one person to call for updates.',
  },
  {
    q: 'Can I choose my own marble, granite or tiles?',
    a: 'Yes. You can select from our range with our team, and we cut, fit and finish whatever you choose.',
  },
  {
    q: 'Which areas do you work in?',
    a: `Our studio is in Bommanahalli, Bengaluru. Call us on ${SITE.phone} to check your location.`,
  },
];

const pad = (n) => String(n).padStart(2, '0');

export default function Residential() {
  const ref = useRef(null);
  const { openEnquiry } = useSite();
  const enquire = () => openEnquiry('Residential');

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // hero
      gsap.from('.rs-hero .rs-in > *', { opacity: 0, y: 36, stagger: 0.1, duration: 1.1, ease: 'power3.out', delay: 0.15 });
      gsap.fromTo('.rs-hero-img', { scale: 1.15 }, { scale: 1, duration: 2.2, ease: 'power3.out' });
      gsap.to('.rs-hero-img', {
        yPercent: 12, ease: 'none',
        scrollTrigger: { trigger: '.rs-hero', start: 'top top', end: 'bottom top', scrub: true },
      });
      // reveal blocks as they scroll in
      ScrollTrigger.batch('[data-rv]', {
        start: 'top 88%',
        once: true,
        onEnter: (els) => gsap.from(els, { opacity: 0, y: 48, stagger: 0.1, duration: 1, ease: 'power3.out' }),
      });
    }, ref);
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, []);

  return (
    <div className="rs" ref={ref}>
      {/* ---------- hero ---------- */}
      <section className="rs-hero" aria-labelledby="rs-title">
        <div className="rs-hero-img" aria-hidden="true" />
        <div className="rs-in">
          <div className="rs-crumb" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span>Services</span>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Residential</span>
          </div>
          <p className="rs-eb">Homes &amp; Villas</p>
          <h1 id="rs-title">Residential Living</h1>
          <p className="rs-lead">
            Villas, apartments and independent homes, designed, built and finished by one team that answers for every
            detail.
          </p>
          <div className="rs-btns">
            <button type="button" className="btn" onClick={enquire}>Plan my home</button>
            <a href={`tel:${SITE.phoneRaw}`} className="mbtn mbtn-light">Call {SITE.phone}</a>
          </div>
        </div>
      </section>

      {/* ---------- intro ---------- */}
      <section className="rs-intro rs-pad">
        <div data-rv>
          <p className="rs-eb">Your home, one crew</p>
          <h2>Homes shaped around the way you live</h2>
        </div>
        <div data-rv>
          <p>
            A home is lived in every day, so every surface has to look right and last. We plan the rooms around your
            family&rsquo;s routine, then our own designers, stone fitters, carpenters and painters build it together,
            from the first sketch to the final coat of paint.
          </p>
          <p>
            Because we supply the marble, granite and tiles and make the furniture ourselves, you get one plan, one
            budget and one team to call.
          </p>
        </div>
      </section>

      {/* ---------- project gallery ---------- */}
      <section className="rs-gal rs-pad" aria-labelledby="rs-gal-t">
        <div className="rs-head" data-rv>
          <p className="rs-eb">Our work</p>
          <h2 id="rs-gal-t">Residential projects</h2>
        </div>
        <div className="rs-gal-g">
          {GALLERY.map((g, i) => (
            <figure key={g.src} className={`rs-gi rs-g${i + 1}`} data-rv>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt={g.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </section>

      {/* ---------- rooms ---------- */}
      <section className="rs-rooms rs-pad" aria-labelledby="rs-rooms-t">
        <div className="rs-rooms-l" data-rv>
          <p className="rs-eb">Room by room</p>
          <h2 id="rs-rooms-t">Spaces we design and build</h2>
          <figure className="rs-rooms-img">
            <div style={{ backgroundImage: "url('/images/abt-us.webp')" }} />
          </figure>
        </div>
        <ol className="rs-rlist">
          {ROOMS.map((r, i) => (
            <li key={r.name} data-rv>
              <span>{pad(i + 1)}</span>
              <div>
                <h3>{r.name}</h3>
                <p>{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- process ---------- */}
      <section className="rs-process rs-pad" aria-labelledby="rs-proc-t">
        <div className="rs-head" data-rv>
          <p className="rs-eb">How we work</p>
          <h2 id="rs-proc-t">From first visit to handover</h2>
        </div>
        <ol className="rs-steps">
          {STEPS.map((s, i) => (
            <li key={s.t} data-rv>
              <b>{pad(i + 1)}</b>
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- why us ---------- */}
      <section className="rs-why rs-pad" aria-labelledby="rs-why-t">
        <div className="rs-head" data-rv>
          <p className="rs-eb">Why Elephant Tusk</p>
          <h2 id="rs-why-t">One team that answers for every detail</h2>
        </div>
        <div className="rs-why-g">
          {WHY.map((w) => (
            <div key={w.t} data-rv>
              <h3>{w.t}</h3>
              <p>{w.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- faq ---------- */}
      <section className="rs-faq rs-pad" aria-labelledby="rs-faq-t">
        <div data-rv>
          <p className="rs-eb">Questions</p>
          <h2 id="rs-faq-t">Before you start</h2>
        </div>
        <div className="rs-faq-l">
          {FAQS.map((f) => (
            <details key={f.q} data-rv>
              <summary>
                {f.q}
                <i aria-hidden="true" />
              </summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- call to action ---------- */}
      <section className="rs-cta" aria-labelledby="rs-cta-t">
        <div data-rv>
          <h2 id="rs-cta-t">Let&rsquo;s plan your home</h2>
          <p>Tell us about your space and we&rsquo;ll set up a site visit.</p>
        </div>
        <div className="rs-btns" data-rv>
          <button type="button" className="btn rs-btn-dark" onClick={enquire}>Enquire now</button>
          <a href={`tel:${SITE.phoneRaw}`} className="mbtn mbtn-light">Call {SITE.phone}</a>
        </div>
      </section>

      {/* ---------- other services ---------- */}
      <section className="rs-more rs-pad" aria-label="Other services">
        <p className="rs-eb">Explore more</p>
        <div className="rs-more-g">
          <Link href={ROUTES.commercial} className="rs-more-c" data-rv>
            <div style={{ backgroundImage: "url('/images/place-to-build/commercial.webp')" }} />
            <span>Commercial Spaces</span>
          </Link>
          <Link href={ROUTES.interiors} className="rs-more-c" data-rv>
            <div style={{ backgroundImage: "url('/images/place-to-build/interior.webp')" }} />
            <span>Interior Craft</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
