'use client';

import { useEffect, useRef } from 'react';
import { gsap } from '@/lib/gsap';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

const STATS = [
  { n: 15, label: 'Years of craft' },
  { n: 450, label: 'Projects delivered' },
  { n: 100, label: '% in-house teams' },
];


 
export default function About({ showMore = true }) {
  const ref = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // counters
      gsap.utils.toArray('[data-n]').forEach((el) => {
        const o = { v: 0 };
        gsap.to(o, {
          v: +el.dataset.n,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 85%' },
          onUpdate: () => (el.textContent = Math.round(o.v)),
        });
      });
      // stone panel parallax
      gsap.fromTo('.ph .in', { scale: 1.25, yPercent: -8 }, {
        scale: 1, yPercent: 8, ease: 'none',
        scrollTrigger: { trigger: '.ph', start: 'top bottom', end: 'bottom top', scrub: true },
      });
      gsap.from('h2', {
        opacity: 0, y: 60, duration: 1.2, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 70%' },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section id="about" className="pad" ref={ref}>
      <h2>Complete construction solutions, under one roof.</h2>
      <div>
        <p>
          From the first sketch to the final coat of paint, we handle every layer of your space. Our designers, stone
          fitters, carpenters and painters work as one crew, so there are no hand-offs and no finger-pointing.
        </p>
        <p>
          We supply premium marble, granite and tiles, install them ourselves, and build the furniture, partitions and
          finishes around them. One plan, one budget, one team to call.
        </p>
        <div className="stats">
          {STATS.map((s) => (
            <div key={s.label}>
              <b data-n={s.n}>0</b>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
         {showMore && <MoreLink href={ROUTES.about} className="mt">More about us</MoreLink>}
      </div>
      <figure className="ph" style={{ gridColumn: '1/-1' }}>
        <div
            className="in"
            style={{ backgroundImage: "url('/images/abt-us.webp')", backgroundPosition: 'center 70%' }}
          />
        <figcaption>Every surface chosen, cut and fitted by us.</figcaption>
      </figure>

    
    </section>
     
  );


   
}
