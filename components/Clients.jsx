'use client';

import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

// placeholder client marks – swap names / SVG paths for real logos
const CLIENTS = [
  { name: 'Orchid Developers', mark: <circle cx="20" cy="20" r="15" /> },
  { name: 'Arka Hotels', mark: <rect x="8" y="8" width="24" height="24" transform="rotate(45 20 20)" /> },
  { name: 'Meridian Realty', mark: <path d="M20 5 36 34H4z" /> },
  { name: 'Lotus Homes', mark: <path d="M20 4l14 8v16l-14 8-14-8V12z" /> },
  { name: 'Veda Retail', mark: <path d="M20 5a15 15 0 1 0 0 30 15 15 0 0 0 0-30zm0 8a7 7 0 1 1 0 14 7 7 0 0 1 0-14z" fillRule="evenodd" /> },
  { name: 'Skyline Offices', mark: <path d="M5 30C5 16 14 8 35 8c0 18-8 27-22 27-3 0-6-2-8-5z" /> },
  { name: 'Sapphire Studio', mark: <path d="M15 4h10v11h11v10H25v11H15V25H4V15h11z" /> },
  { name: 'Greenfield Villas', mark: <path d="M4 34V6h8l8 14 8-14h8v28h-7V19l-9 15-9-15v15z" /> },
];

const Arrow = ({ d }) => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
    <path d={d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Clients: endless marquee that eases to a stop on hover, with prev / next nudges. */
export default function Clients() {
  const secRef = useRef(null);
  const trackRef = useRef(null);
  const nudgeRef = useRef(() => {});

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const sec = secRef.current;
    const tr = trackRef.current;
    const items = [...tr.children].filter((c) => !c.hasAttribute('data-c'));
    const S = { x: 0 };
    const sp = { v: reduce ? 0 : 1 };
    const speed = 55;
    let set = 0;
    let vis = true;
    let rz;
    let disposed = false;

    const removeClones = () => tr.querySelectorAll('[data-c]').forEach((e) => e.remove());
    const setup = () => {
      if (disposed) return;
      removeClones();
      set = tr.scrollWidth;
      if (!set) return;
      const n = Math.ceil((window.innerWidth * 2) / set) + 1;
      for (let k = 0; k < n; k++)
        items.forEach((it) => {
          const c = it.cloneNode(true);
          c.setAttribute('data-c', '');
          c.setAttribute('aria-hidden', 'true');
          tr.appendChild(c);
        });
    };
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(setup);
    const onResize = () => {
      clearTimeout(rz);
      rz = setTimeout(setup, 250);
    };
    window.addEventListener('resize', onResize);

    const io = new IntersectionObserver((e) => (vis = e[0].isIntersecting), { threshold: 0 });
    io.observe(sec);

    const tick = () => {
      if (!vis || !set) return;
      S.x -= speed * sp.v * (gsap.ticker.deltaRatio() / 60);
      S.x = gsap.utils.wrap(-set, 0, S.x);
      tr.style.transform = `translate3d(${S.x}px,0,0)`;
    };
    gsap.ticker.add(tick);

    const hold = (on) => {
      if (reduce) return;
      gsap.to(sp, { v: on ? 0 : 1, duration: on ? 0.5 : 0.9, ease: 'power2.out', overwrite: true });
    };
    const enter = () => hold(true);
    const leave = () => hold(false);
    sec.addEventListener('mouseenter', enter);
    sec.addEventListener('mouseleave', leave);
    sec.addEventListener('focusin', enter);
    sec.addEventListener('focusout', leave);

    nudgeRef.current = (d) => {
      if (!set) return;
      const step = (set / items.length) * 2;
      gsap.to(S, { x: S.x + d * step, duration: 0.9, ease: 'power3.out', overwrite: true });
    };

    return () => {
      disposed = true;
      gsap.ticker.remove(tick);
      gsap.killTweensOf([S, sp]);
      clearTimeout(rz);
      window.removeEventListener('resize', onResize);
      io.disconnect();
      sec.removeEventListener('mouseenter', enter);
      sec.removeEventListener('mouseleave', leave);
      sec.removeEventListener('focusin', enter);
      sec.removeEventListener('focusout', leave);
      removeClones();
    };
  }, []);

  return (
    <section id="clients" ref={secRef} aria-label="Our clients">
      <div className="clh">
        <h2>Trusted by owners, builders and brands</h2>
        <div className="cla">
          <MoreLink href={ROUTES.clients} className="clm">View all clients</MoreLink>
          <button aria-label="Previous logos" onClick={() => nudgeRef.current(1)}>
            <Arrow d="M10 3 5 8l5 5" />
          </button>
          <button aria-label="Next logos" onClick={() => nudgeRef.current(-1)}>
            <Arrow d="M6 3l5 5-5 5" />
          </button>
        </div>
      </div>
      <div className="clv">
        <ul className="clt" ref={trackRef}>
          {CLIENTS.map((c) => (
            <li className="lg" key={c.name}>
              <svg viewBox="0 0 40 40" fill="currentColor" aria-hidden="true">
                {c.mark}
              </svg>
              <span>{c.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
