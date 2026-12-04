'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, ScrollTrigger, markSiteReady, prefersReducedMotion } from '@/lib/gsap';
import { IMAGES, SITE } from '@/lib/site';

/* Preloader: counter runs to 100% while an arch of the hero image rises,
   then the arch expands into the full-screen hero. */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const parchRef = useRef(null);
  const countRef = useRef(null);

  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
    const de = document.documentElement;
    let cancelled = false;

    const finish = () => {
      if (cancelled) return;
      de.style.overflow = '';
      setDone(true);
      markSiteReady();
      ScrollTrigger.refresh();
    };

    if (prefersReducedMotion()) {
      finish();
      return () => {
        cancelled = true;
      };
    }

    de.style.overflow = 'hidden';
    const W = window.innerWidth;
    const Hh = window.innerHeight;
    const aw = Math.min(W * (W < 700 ? 0.66 : 0.36), 440);
    const ah = Math.min(Hh * 0.6, 620);
    const side = (W - aw) / 2;
    const r = aw / 2;
    de.style.setProperty('--aw', aw + 'px');
    de.style.setProperty('--ah', ah + 'px');

    const pa = parchRef.current;
    const clip = (t, s, rr) => (pa.style.clipPath = `inset(${t}px ${s}px 0px ${s}px round ${rr}px ${rr}px 0px 0px)`);
    clip(Hh, side, r);

    const ctx = gsap.context(() => {
      gsap.from('.ring', { opacity: 0, y: 70, duration: 1.3, stagger: 0.15, ease: 'power3.out' });
      gsap.from('#pe', { scale: 0.6, opacity: 0, duration: 1.1, ease: 'back.out(1.6)' });
      gsap.from('.wm', { opacity: 0, scale: 0.92, duration: 2, ease: 'power2.out' });
      gsap.fromTo('#parch .in', { scale: 1.3 }, { scale: 1.12, duration: 3.4, ease: 'none' });
    });

    const p = { v: 0 };
    const load = new Promise((res) =>
      document.readyState === 'complete' ? res() : window.addEventListener('load', res, { once: true })
    );
    const prog = new Promise((res) => {
      ctx.add(() =>
        gsap.to(p, {
          v: 100,
          duration: 3.4,
          ease: 'power2.inOut',
          onUpdate: () => {
            if (countRef.current) countRef.current.textContent = Math.round(p.v);
            clip(Hh - (ah * p.v) / 100, side, r);
          },
          onComplete: res,
        })
      );
    });

    Promise.all([prog, load]).then(() => {
      if (cancelled) return;
      const o = { t: Hh - ah, s: side, r };
      ctx.add(() =>
        gsap
          .timeline({ onComplete: finish })
          .to('#pcw,#ptag', { opacity: 0, duration: 0.4 })
          .to(o, { t: 0, s: 0, r: 0, duration: 1.8, ease: 'power4.inOut', onUpdate: () => clip(o.t, o.s, o.r) }, '<.1')
          .to('#parch .in', { scale: 1, duration: 1.8, ease: 'power4.inOut' }, '<')
          .to('#pe', { y: -30, opacity: 0, duration: 0.7, ease: 'power2.in' }, '<.25')
          .to('#pre,.ring', { opacity: 0, duration: 0.6 }, '<.4')
      );
    });

    return () => {
      cancelled = true;
      ctx.revert();
      de.style.overflow = '';
    };
  }, []);

  if (done) return null;

  return (
    <>
      <div id="pre" className="pl" role="status" aria-label="Loading Elephant Tusk">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <polygon
            points="3.8,2.5 96.2,2.5 98.4,6.3 98.4,93.7 96.2,97.5 3.8,97.5 1.6,93.7 1.6,6.3"
            fill="none"
            stroke="#ffffff4d"
            strokeWidth="1"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
        <div className="wm" aria-hidden="true">
          <span>Elephant</span>
          <span>Tusk</span>
        </div>
      </div>
      <div className="ring r1 pl" />
      <div className="ring r2 pl" />
      <div id="parch" className="pl" ref={parchRef}>
        <div className="in p1" />
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img id="pe" className="pl" src={IMAGES.logo} alt="Elephant Tusk logo" />
      <div id="pcw" className="pl">
        <span ref={countRef}>0</span>
        <sup>%</sup>
      </div>
      <div id="ptag" className="pl">{SITE.tagline}</div>
    </>
  );
}
