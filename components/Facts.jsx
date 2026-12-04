'use client';

import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';

const FACTS = [
  { n: 12, s: '+', label: 'Years of Experience' },
  { n: 450, s: '+', label: 'Projects Completed' },
  { n: 98, s: '%', label: 'Happy Clients' },
  { n: 25, s: '+', label: 'Design Experts' },
];

/* Fun facts: numbers count up from 1 when the row scrolls into view. */
export default function Facts() {
  const ref = useRef(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const nums = gsap.utils.toArray('.cn');
      nums.forEach((c, i) => (c.textContent = reduce ? FACTS[i].n : 1));
      if (reduce) return;
      gsap.from('.fcell', {
        opacity: 0, y: 40, stagger: 0.12, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 80%' },
      });
      nums.forEach((c, i) => {
        const o = { v: 1 };
        gsap.to(o, {
          v: FACTS[i].n, duration: 2.4, delay: i * 0.15, ease: 'power2.out',
          scrollTrigger: { trigger: ref.current, start: 'top 80%' },
          onUpdate: () => (c.textContent = Math.round(o.v)),
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="facts" ref={ref} aria-label="Fun facts">
      <div className="frow">
        {FACTS.map((f, i) => (
          <div className="fcell" key={f.label}>
            <span className="fidx">{String(i + 1).padStart(2, '0')}</span>
            <div>
              <b className="fnum">
                <span className="cn">1</span>
                <span className="cs">{f.s}</span>
              </b>
              <p className="flab">{f.label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
