'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap'; 
import { NavLink } from './Navbar';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

const IMG = '/images/complete-construction-solutions/';

const PANELS = [
  { title: 'Gypsum & Ready Mix Plaster', href: ROUTES.gypsum, text: 'Smooth, consistent wall and ceiling finishes, supplied and applied by our own crews.', bg: '#5e2b22', img: IMG + 'gypsum-and-ready-mix-plaster.webp'},

  { title: 'Tile Adhesives', href: ROUTES.tileAdhesives, text: 'A strong, lasting bond for tiles, marble and granite, matched to every surface.', bg: '#ead0bd', dark: true, img: IMG + 'tile-adhesives.webp' },

  { title: 'Waterproofing', href: ROUTES.waterproofing, text: 'Membranes and coatings for roofs, bathrooms and basements, applied with care.', bg: '#5f7762', img: IMG + 'waterproofing.webp' },

  { title: 'Grouts & Construction Chemicals', href: ROUTES.grouts, text: 'Grouts, sealants and repair chemicals that keep every joint clean and protected.', bg: '#a37036', img: IMG + 'grouts-and-construction-chemicals.webp' },

  { title: 'Turnkey Application Services', href: ROUTES.turnkey, text: 'One team to plan, supply, apply and hand over, so you deal with a single contact.', bg: '#2a2623', img: IMG + 'turnkey-application-services.webp' },
];
const LIST = ['Gypsum & Ready Mix Plaster', 'Tile Adhesives', 'Waterproofing', 'Grouts & Construction Chemicals', 'Turnkey Application Services'];

/* Supply & application: sticky heading, panels wipe in, image slides in then zooms. */
export default function Solutions() {
  const wrapRef = useRef(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const ctx = gsap.context(() => {
      const sd = gsap.utils.toArray('.sd');
      const fg = gsap.utils.toArray('.fig');
      const cp = gsap.utils.toArray('.cap');
      const N = sd.length;
      const P = 3.4;

      if (reduce) {
        sd.slice(1).forEach((e) => (e.style.display = 'none'));
        gsap.set(fg[0], { scale: 1 });
        return;
      }
      gsap.set(sd.slice(1), { clipPath: 'inset(0% 100% 0% 0%)' });
      gsap.set(fg, { xPercent: -140, scale: 0.62 });
      gsap.set(cp, { opacity: 0, y: 30 });

      const T = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (s) =>
            setActive(Math.max(0, Math.min(N - 1, Math.floor((s.progress * s.animation.duration() + 0.5) / P)))),
        },
      });
      sd.forEach((s, i) => {
        const t = i * P;
        if (i > 0) {
          T.fromTo(s, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.8, ease: 'power3.inOut', immediateRender: false }, t)
            .to(fg[i - 1], { xPercent: 14, duration: 0.8, ease: 'power2.in' }, t);
        }
        T.fromTo(fg[i], { xPercent: -140 }, { xPercent: 0, duration: 1.1, ease: 'power3.out', immediateRender: false }, t + 0.3)
          .to(fg[i], { scale: 1, duration: 1, ease: 'power2.inOut' }, t + 1.5)
          .to(cp[i], { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' }, t + 2.1);
      });
      T.to({}, { duration: 0.4 }, (N - 1) * P + 2.7);
    }, wrapRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className="pw" id="pws" ref={wrapRef} style={{ '--k': 6.2 }}>
      <section id="sol" aria-label="Supply and application">
        <div className="lf">
          <p className="eb">Supply &amp; Application</p>
          <h2>Complete Construction Solutions</h2>
          <ol>
            {LIST.map((l, i) => (
              <li key={l} className={i === active ? 'on' : ''}>{l}</li>
            ))}
          </ol>
          <NavLink to="contact" className="lk">Request a quote &rarr;</NavLink>
        </div>
        <div className="rp">
          {PANELS.map((p) => (
            <div key={p.title} className={`sd${p.dark ? ' dk' : ''}`} style={{ '--bg': p.bg }}>
              <div className="fig">
                <img src={p.img} alt={p.title} />
              </div>
              <div className="cap">
                <div>
                  <h3>{p.title}</h3>
                  <MoreLink href={p.href} variant={p.dark ? 'dark' : 'light'} className="sm">Know more</MoreLink>
                </div>
                <p>{p.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
