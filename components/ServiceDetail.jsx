'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { gsap, ScrollTrigger, prefersReducedMotion } from '@/lib/gsap';
import { SITE } from '@/lib/site';
import { SERVICE_GROUPS, WHY_US, groupLabel, serviceHref, servicesInGroup } from '@/lib/innerservice';
import ServiceEnquiry from './ServiceEnquiry';

const pad = (n) => String(n).padStart(2, '0');

/* ---------- shared Tailwind class sets ---------- */
// breakpoints (tailwind.config.js): base = mobile 320–776px, md = tablet 777–1199px, lg = desktop 1200px+
const EB = 'mb-4 text-[.74rem] font-medium uppercase tracking-[.3em] text-[#94622b]';
const H2 = 'font-display text-[clamp(1.8rem,3vw,2.7rem)] leading-[1.12]';
const SEC = 'pb-[9vh] last:pb-0';
const BODY = 'text-[#6b6459]';
const BTN_ROW =
  'flex flex-col items-stretch gap-[.9rem] text-center md:flex-row md:flex-wrap md:items-center';
const BTN =
  'inline-flex items-center justify-center rounded-full bg-[#94622b] px-9 py-[.95rem] text-base text-white transition-colors duration-300 hover:bg-[#1c1a17]';
const BTN_DARK =
  'inline-flex items-center justify-center rounded-full bg-[#1c1a17] px-9 py-[.95rem] text-base text-white transition-colors duration-300 hover:bg-white hover:text-[#1c1a17]';
const BTN_OUTLINE =
  'inline-flex items-center justify-center whitespace-nowrap rounded-full border border-white/70 px-[1.6rem] py-[.95rem] text-[.74rem] font-medium uppercase leading-none tracking-[.2em] text-white transition-colors duration-300 hover:border-white hover:bg-white hover:text-[#1c1a17]';

/* gallery: layout adapts to the number of photos (full class names so Tailwind keeps them) */
const GALLERY_GRID = {
  1: 'grid-cols-1 auto-rows-[clamp(220px,28vw,420px)]',
  2: 'grid-cols-2 auto-rows-[clamp(180px,20vw,300px)]',
  4: 'grid-cols-2 auto-rows-[clamp(120px,30vw,220px)] md:auto-rows-[clamp(130px,13vw,220px)]',
  many: 'grid-cols-2 auto-rows-[clamp(120px,30vw,220px)] md:grid-cols-3 md:auto-rows-[clamp(130px,13vw,220px)]',
};
const galleryItem = (i, n) => {
  if ([3, 5, 6].includes(n) && i === 0) return 'col-span-2 md:row-span-2';
  if (n === 5 && i === 4) return 'md:col-span-2';
  if (n === 6 && i === 5) return 'col-span-2 md:col-span-1';
  return '';
};

const Arrow = ({ className = '' }) => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" className={`flex-none transition duration-200 ${className}`}>
    <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/** One inner service page: banner, content column and a sticky sidebar. */
export default function ServiceDetail({ service }) {
  const ref = useRef(null);
  const enqRef = useRef(null);
  const enquire = () => enqRef.current?.open();
  const s = service;
  const short = (s.menuLabel || s.title).toLowerCase();
  const n = s.gallery?.length || 0;

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-in] > *', { opacity: 0, y: 30, stagger: 0.08, duration: 1, ease: 'power3.out', delay: 0.1 });
      gsap.fromTo('[data-hero-img]', { scale: 1.12 }, { scale: 1, duration: 2, ease: 'power3.out' });
      ScrollTrigger.batch('[data-rv]', {
        start: 'top 90%',
        once: true,
        onEnter: (els) => gsap.from(els, { opacity: 0, y: 40, stagger: 0.08, duration: 0.9, ease: 'power3.out' }),
      });
    }, ref);
    const t = setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => {
      clearTimeout(t);
      ctx.revert();
    };
  }, [s.slug]);

  return (
    <div ref={ref} className="bg-white">
      {/* ---------- banner (half height) ---------- */}
      <section
        aria-labelledby="sv-title"
        className="relative flex min-h-[52svh] items-end overflow-hidden bg-[#2b2118] px-[6vw] pb-[6vh] pt-[calc(5.6rem+4vh)] text-white md:min-h-[46svh]"
      >
        <div
          data-hero-img
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url('${s.banner}')` }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(90deg,#000c,#0006_55%,#0002),linear-gradient(#0000_50%,#0007)]"
        />
        <div data-hero-in className="relative z-[1] max-w-[52rem]">
          <div
            role="navigation"
            aria-label="Breadcrumb"
            className="mb-[1.4rem] flex flex-wrap gap-[.6rem] text-[.78rem] uppercase tracking-[.14em] text-white/70"
          >
            <Link href="/" className="hover:text-[#d2a465]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/services" className="hover:text-[#d2a465]">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{s.menuLabel || s.title}</span>
          </div>
          <p className="mb-[.6rem] font-display text-[clamp(1rem,1.6vw,1.3rem)] text-[#d2a465]">{s.eyebrow}</p>
          <h1 id="sv-title" className="font-display text-[clamp(2.4rem,5.2vw,4.8rem)] leading-[1.02]">
            {s.title}
          </h1>
          <p className="mb-[1.6rem] mt-4 max-w-[36rem] text-white/[.85]">{s.lead}</p>
          <div className={BTN_ROW}>
            <button type="button" className={BTN} onClick={enquire}>Enquire now</button>
            <a href={`tel:${SITE.phoneRaw}`} className={BTN_OUTLINE}>Call {SITE.phone}</a>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 items-start gap-10 px-[6vw] pb-[10vh] pt-[8vh] md:pb-[12vh] md:pt-[10vh] lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-[5vw]">
        {/* ---------- main column ---------- */}
        <div className="min-w-0">
          <section aria-labelledby="sv-intro-t" className={SEC}>
            <p className={EB} data-rv>{groupLabel(s.group)}</p>
            <h2 id="sv-intro-t" className={`${H2} mb-[1.6rem]`} data-rv>{s.intro.heading}</h2>
            {s.intro.body.map((p) => (
              <p key={p.slice(0, 24)} className={`${BODY} mb-[1.2rem] max-w-[46rem]`} data-rv>{p}</p>
            ))}
          </section>

          {n > 0 && (
            <section aria-labelledby="sv-gal-t" className={SEC}>
              <p className={EB} data-rv>Our work</p>
              <h2 id="sv-gal-t" className={`${H2} mb-[1.6rem]`} data-rv>{s.title} projects</h2>
              <div className={`grid gap-[.8rem] ${GALLERY_GRID[n] || GALLERY_GRID.many}`}>
                {s.gallery.map((g, i) => (
                  <figure key={g.src} data-rv className={`group m-0 overflow-hidden rounded bg-[#e6ddd0] ${galleryItem(i, n)}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={g.src}
                      alt={g.alt}
                      loading="lazy"
                      className="block h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
                    />
                  </figure>
                ))}
              </div>
            </section>
          )}

          <section aria-labelledby="sv-feat-t" className={SEC}>
            <p className={EB} data-rv>{s.features.eyebrow}</p>
            <h2 id="sv-feat-t" className={`${H2} mb-[1.6rem]`} data-rv>{s.features.heading}</h2>
            <ol className="m-0 grid list-none grid-cols-1 border-t border-[#e8e1d6] p-0 md:grid-cols-2 md:gap-x-10 lg:gap-x-12">
              {s.features.items.map((f, i) => (
                <li key={f.name} data-rv className="grid grid-cols-[2.8rem_1fr] gap-[.8rem] border-b border-[#e8e1d6] py-6">
                  <span className="pt-[.45rem] text-[.75rem] tracking-[.2em] text-[#94622b]">{pad(i + 1)}</span>
                  <div>
                    <h3 className="mb-[.3rem] font-display text-[1.35rem]">{f.name}</h3>
                    <p className={`${BODY} text-[.95rem] leading-relaxed`}>{f.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section
            aria-labelledby="sv-proc-t"
            className="mb-[9vh] rounded-md bg-[#34241b] px-[clamp(1.2rem,3vw,3rem)] py-8 text-[#f3e6d3] md:py-12"
          >
            <p className={`${EB} !text-[#d2a465]`} data-rv>How we work</p>
            <h2 id="sv-proc-t" className={`${H2} mb-[1.6rem]`} data-rv>From first visit to handover</h2>
            <ol className="m-0 mt-[.4rem] list-none p-0">
              {s.process.map((p, i) => (
                <li
                  key={p.t}
                  data-rv
                  className="grid grid-cols-[3rem_1fr] gap-4 border-t border-white/10 py-[1.2rem] md:grid-cols-[4rem_1fr]"
                >
                  <b className="font-display text-[2rem] font-normal leading-none text-[#d2a465]">{pad(i + 1)}</b>
                  <div>
                    <h3 className="mb-1 font-display text-[1.25rem] text-white">{p.t}</h3>
                    <p className="text-[.93rem] leading-relaxed text-[#d9cbb6]">{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="sv-why-t" className={SEC}>
            <p className={EB} data-rv>Why Elephant Tusk</p>
            <h2 id="sv-why-t" className={`${H2} mb-[1.6rem]`} data-rv>One team that answers for every detail</h2>
            <div className="grid grid-cols-1 gap-x-12 border-t border-[#e8e1d6] md:grid-cols-2">
              {WHY_US.map((w) => (
                <div key={w.t} data-rv className="border-b border-[#e8e1d6] py-[1.6rem]">
                  <h3 className="mb-[.4rem] font-display text-[1.3rem]">{w.t}</h3>
                  <p className={`${BODY} text-[.95rem] leading-relaxed`}>{w.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section aria-labelledby="sv-faq-t" className={SEC}>
            <p className={EB} data-rv>Questions</p>
            <h2 id="sv-faq-t" className={`${H2} mb-[1.6rem]`} data-rv>Before you start</h2>
            <div className="border-t border-[#e8e1d6]">
              {s.faqs.map((f) => (
                <details key={f.q} data-rv className="group border-b border-[#e8e1d6]">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-[1.4rem] font-display text-[1.2rem] leading-[1.35] transition-colors hover:text-[#94622b] [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span aria-hidden="true" className="relative h-[14px] w-[14px] flex-none">
                      <span className="absolute inset-x-0 top-1/2 h-[1.5px] bg-current" />
                      <span className="absolute inset-x-0 top-1/2 h-[1.5px] rotate-90 bg-current transition-transform duration-300 group-open:rotate-0" />
                    </span>
                  </summary>
                  <p className={`${BODY} pb-[1.4rem] pr-10`}>{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        </div>

        {/* ---------- sidebar ---------- */}
        <aside aria-label="Services and enquiry" className="grid items-start gap-[1.4rem] md:grid-cols-2 lg:sticky lg:top-[7.1rem] lg:grid-cols-1">
          <div className="rounded-md bg-[#f6f3ee] px-[1.4rem] py-[1.6rem]">
            <h2 className="mb-[1.2rem] border-b border-[#d9d0c1] pb-[.9rem] font-display text-[1.5rem]">Our Services</h2>
            {SERVICE_GROUPS.map((g, gi) => (
              <div key={g.key} className={gi > 0 ? 'mt-[1.2rem]' : ''}>
                <h3 className="mb-2 font-[Outfit,sans-serif] text-[.7rem] font-medium uppercase tracking-[.24em] text-[#94622b]">
                  {g.label}
                </h3>
                <ul className="m-0 grid list-none gap-[.2rem] p-0">
                  {servicesInGroup(g.key).map((x) => {
                    const on = x.slug === s.slug;
                    return (
                      <li key={x.slug}>
                        <Link
                          href={serviceHref(x.slug)}
                          aria-current={on ? 'page' : undefined}
                          className={`group flex items-center justify-between gap-[.6rem] rounded px-[.8rem] py-[.55rem] text-[.95rem] transition-colors duration-200 ${
                            on ? 'bg-[#34241b] text-white' : 'text-[#1c1a17] hover:bg-white'
                          }`}
                        >
                          <span>{x.menuLabel || x.title}</span>
                          <Arrow
                            className={on ? 'text-[#d2a465]' : 'opacity-40 group-hover:translate-x-0.5 group-hover:opacity-100'}
                          />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <div className="rounded-md bg-[#a37036] px-[1.4rem] py-7 text-white">
            <p className={`${EB} !mb-[.6rem] !text-[#f3e6d3]`}>Enquire</p>
            <h2 className="font-display text-[1.5rem] leading-[1.2]">Planning a {short} project?</h2>
            <p className="mb-[1.2rem] mt-[.7rem] text-[.92rem] text-white/[.85]">
              Share a few details and our team will call you back within one working day.
            </p>
            <button type="button" className={`${BTN_DARK} mb-[.9rem] w-full`} onClick={enquire}>Enquire now</button>
            <a href={`tel:${SITE.phoneRaw}`} className="block break-words py-1 text-[.92rem] text-white hover:underline">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="block break-words py-1 text-[.92rem] text-white hover:underline">
              {SITE.email}
            </a>
          </div>
        </aside>
      </div>

      {/* ---------- call to action ---------- */}
      

      <ServiceEnquiry ref={enqRef} service={s} />
    </div>
  );
}