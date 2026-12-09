'use client';

import { useEffect, useRef } from 'react';
import { gsap, onSiteReady, prefersReducedMotion } from '@/lib/gsap';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

const SLIDES = [
  { small: 'Homes & Villas', lines: ['Residential', 'Living'], text: 'Homes shaped around the way you live, finished by one dedicated team.', href: ROUTES.residential },
  { small: 'Offices & Retail', lines: ['Commercial', 'Spaces'], text: 'Workplaces and storefronts that look composed and work hard.', href: ROUTES.commercial },
  { small: 'Fit-out & Finishes', lines: ['Interior', 'Design'], text: 'Stone, wood, paint and glass, designed and fitted as one.', href: ROUTES.interiors },
];

/* each heading line gets its own clipping mask, so a line that slides up
   disappears on its own instead of sliding into the line above it */
const LINE_MASK = { display: 'block', overflow: 'hidden', paddingBottom: '.12em', marginBottom: '-.12em' };

/** Splits a heading into lines, words and single letters (`.c`) for the letter animation. */
function SplitHeading({ lines }) {
  return (
    <h1>
      {lines.map((line, li) => (
        <span key={li} className="hl" style={LINE_MASK}>
          {line.split(' ').map((word, wi) => (
            <span key={wi} style={{ whiteSpace: 'nowrap' }}>
              {wi > 0 && ' '}
              {[...word].map((ch, ci) => (
                <span key={ci} className="c">{ch}</span>
              ))}
            </span>
          ))}
        </span>
      ))}
    </h1>
  );
}

export default function Hero() {
  const wrapRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    let offReady = () => {};

    // pointer parallax on the hero images
    const frameImgs = wrapRef.current.querySelectorAll('.frame .in');
    const onMove = (e) => {
      const mx = e.clientX / window.innerWidth - 0.5;
      const my = e.clientY / window.innerHeight - 0.5;
      gsap.to(frameImgs, { x: mx * -28, y: my * -28, duration: 1, ease: 'power2.out', overwrite: 'auto' });
    };
    window.addEventListener('pointermove', onMove);

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray('.slide');
      const ims = gsap.utils.toArray('.im');
      const first = slides[0];
      const rest = slides.slice(1);

      gsap.set(rest, { autoAlpha: 0 });
      rest.forEach((sl) => {
        gsap.set(sl.querySelectorAll('.c'), { yPercent: 110 });
        gsap.set(sl.querySelectorAll('p,small,.mbtn'), { opacity: 0, y: 20 });
      });
      const introTxt = gsap.from(first.querySelectorAll('.c'), {
        yPercent: 110, duration: 1.1, stagger: 0.03, ease: 'power4.out', paused: true,
      });
      gsap.set(first.querySelectorAll('p,small,.mbtn'), { opacity: 0, y: 20 });
      gsap.set(ims.slice(1), { clipPath: 'inset(100% 0% 0% 0%)' });

      offReady = onSiteReady(() => {
        introTxt.play();
        gsap.to(first.querySelectorAll('p,small,.mbtn'), { opacity: 1, y: 0, duration: 1, delay: 0.5, ease: 'power3.out' });
      });

      if (reduce) {
        rest.forEach((s) => (s.style.display = 'none'));
        ims.slice(1).forEach((m) => (m.style.display = 'none'));
        gsap.set('.c', { yPercent: 0 });
        return;
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1,
          onUpdate: (s) => {
            if (barRef.current) barRef.current.style.width = s.progress * 100 + '%';
          },
        },
        defaults: { ease: 'power3.inOut' },
      });

      // per change: old text leaves -> old slide hidden -> image wipes -> new text rises (overlapping the wipe)
      const HOLD = 0.9; // how long each slide stays before the next change (scroll distance)
      let at = 0;
      slides.forEach((sl, i) => {
        const chars = sl.querySelectorAll('.c');
        const extras = sl.querySelectorAll('p,small,.mbtn');

        if (i > 0) {
          tl.set(sl, { autoAlpha: 1 }, at);
          tl.fromTo(chars, { yPercent: 110 }, { yPercent: 0, stagger: 0.02, duration: 0.8, ease: 'power3.out' }, at);
          tl.fromTo(extras, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }, at + 0.3);
          at += 0.8;
        }

        if (i < slides.length - 1) {
          const out = at + HOLD;
          const textOut = 0.5 + chars.length * 0.012;
          tl.to(chars, { yPercent: -110, stagger: 0.012, duration: 0.5, ease: 'power3.in' }, out);
          tl.to(extras, { opacity: 0, y: -20, duration: 0.35, ease: 'power2.in' }, out);
          tl.set(sl, { autoAlpha: 0 }, out + textOut); // nothing of this slide is left on screen
          tl.fromTo(ims[i + 1], { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1 }, out + 0.15);
          tl.fromTo(ims[i + 1].querySelector('.in'), { scale: 1.3 }, { scale: 1, duration: 1.1 }, out + 0.15);
          tl.to(ims[i].querySelector('.in'), { scale: 1.12, duration: 1.1 }, out + 0.15);
          at = out + 0.15 + 0.7; // next text starts while the wipe is finishing
        }
      });
      tl.to({}, { duration: 0.4 }); // short rest on the last slide before the section ends
    }, wrapRef);

    return () => {
      window.removeEventListener('pointermove', onMove);
      offReady();
      ctx.revert();
    };
  }, []);

  return (
    <div className="pw" id="pwh" ref={wrapRef} style={{ '--k': 3.6 }}>
      <header id="hero">
        {SLIDES.map((s) => (
          <div className="slide" key={s.small}>
            <small>{s.small}</small>
            <SplitHeading lines={s.lines} />
            <p>{s.text}</p>
            <MoreLink href={s.href} variant="light">Explore {s.lines[0]}</MoreLink>
          </div>
        ))}
        <div className="frame">
          <div className="im"><div className="in p1" /></div>
          <div className="im"><div className="in p2" /></div>
          <div className="im"><div className="in p3" /></div>
        </div>
        <div id="bar"><i ref={barRef} /></div>
        <div className="hint">Scroll to explore</div>
      </header>
    </div>
  );
}