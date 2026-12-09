'use client';

import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

const QUOTES = [
  { q: 'We had three contractors for one house. Elephant Tusk did the marble, the paint and the furniture, and the finish was beautifully even throughout.', name: 'Anita Rao', role: 'Homeowner, Bengaluru' },
  { q: 'Our showroom needed glass partitions and new flooring in a short window. One team, one schedule, and we opened on time.', name: 'Rahul Mehta', role: 'Director, Retail showroom' },
  { q: 'The stone was chosen with care and fitted precisely. It is the kind of detail that clients notice the moment they walk in.', name: 'Priya Nair', role: 'Interior consultant' },
];

/* Testimonials: sticky stage, parallax background, quotes one after another. */
export default function Testimonials() {
  const wrapRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const countEl = countRef.current; // kept so a late scroll update never reads a cleared ref
    const ctx = gsap.context(() => {
      const qs = gsap.utils.toArray('.tq');
      gsap.set(qs, { opacity: 0, y: 50 });
      gsap.fromTo('.tbg', { yPercent: -9 }, {
        yPercent: 9, ease: 'none',
        scrollTrigger: { trigger: wrapRef.current, start: 'top bottom', end: 'bottom top', scrub: true },
      });
      const T = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.8,
          onUpdate: (s) => countEl && (countEl.textContent = '0' + Math.min(3, Math.floor(s.progress * 3) + 1)),
        },
      });
      qs.forEach((q, i) => {
        const t = i * 1.6;
        T.to(q, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, t + 0.1);
        if (i < qs.length - 1) T.to(q, { opacity: 0, y: -50, duration: 0.4, ease: 'power2.in' }, t + 1.2);
      });
      T.to({}, { duration: 0.01 }, 4.6);
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pw" id="pwt" ref={wrapRef} style={{ '--k': 4.2 }}>
      <section id="testi" aria-label="Client testimonials">
        <div className="tbg" aria-hidden="true" />
        <div className="tov" aria-hidden="true" />
        <div className="tin">
          {QUOTES.map((t) => (
            <figure className="tq" key={t.name}>
              <blockquote>&ldquo;{t.q}&rdquo;</blockquote>
              <figcaption>
                <b>{t.name}</b>
                <span>{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="tn" aria-hidden="true">
          <span ref={countRef}>01</span> / 03
        </div>
        <MoreLink href={ROUTES.testimonials} variant="light" className="tmore">Read all stories</MoreLink>
      </section>
    </div>
  );
}
