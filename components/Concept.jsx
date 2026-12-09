'use client';

import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { IMAGES } from '@/lib/site';
import { initConceptFlowers, ELEPHANT_PARALLAX } from '@/lib/conceptFlowers';
import StandingElephant from './StandingElephant';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

export default function Concept() {
  const wrapRef = useRef(null);
  const secRef = useRef(null);
  const trackRef = useRef(null);
  const canvasRef = useRef(null);
  const eleRef = useRef(null);

  useEffect(() => {
    const sec = secRef.current;
    if (prefersReducedMotion()) {
      sec.classList.add('rm');
      return () => sec.classList.remove('rm');
    }
    let stopFlowers = () => {};

    const ctx = gsap.context(() => {
      gsap.from('.c1 .eb,.c1 h2,.c1 .l,.c1 .mbtn,.c1 .em', {
        opacity: 0, y: 30, stagger: 0.12, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: sec, start: 'top 70%' },
      });
      // elephant steps out of the forest as the section arrives
      gsap.fromTo('.rele-sway,.rele-shadow', { opacity: 0, x: -90 }, {
        opacity: 1, x: 0, duration: 1.8, ease: 'power2.out',
        scrollTrigger: { trigger: wrapRef.current, start: 'top 85%', once: true },
      });
      gsap
        .timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: wrapRef.current,
            start: 'top top',
            end: () => '+=' + window.innerHeight * 2.6,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        })
        .to(trackRef.current, { x: () => -window.innerWidth, duration: 1 }, 0)
        .fromTo('.big span', { xPercent: 45, opacity: 0 }, { xPercent: 0, opacity: 1, stagger: 0.08, duration: 0.45, ease: 'power2.out' }, 0.35)
        .fromTo('.cimg', { xPercent: 125 }, { xPercent: 0, duration: 0.5, ease: 'power2.out' }, 0.45)
        .fromTo('.in3', { xPercent: -3 }, { xPercent: 3, duration: 1 }, 0)
        .fromTo('.cbg-img', { xPercent: -4, scale: 1.12 }, { xPercent: 4, scale: 1.04, duration: 1 }, 0)
        // elephant stands deeper in the forest: it drifts slower than the text
        .to(eleRef.current, { x: () => -window.innerWidth * ELEPHANT_PARALLAX, scale: 1.05, duration: 1 }, 0);
    }, wrapRef);

    stopFlowers = initConceptFlowers(sec, canvasRef.current, trackRef.current);

    return () => {
      stopFlowers();
      ctx.revert();
    };
  }, []);

  return (
    <div className="pw" id="pwc" ref={wrapRef} style={{ '--k': 4.6 }}>
      <section id="conc" ref={secRef} aria-label="The concept">
        <div className="ctrack" ref={trackRef}>
          <div className="cp c1">
            <p className="eb">The concept</p>
            <h2>
              Elephant Tusk is a complete construction and interiors studio, designed around craft, durability and
              timeless living
            </h2>
            <p className="l">
              Inspired by natural stone and warm timber, we bring marble, granite, tiles, furniture, paint and glass
              together into one considered, lasting space.
            </p>
            {/* <MoreLink href={ROUTES.concept} className="mt">Discover our concept</MoreLink> */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img className="em" src={IMAGES.logo} alt="" />
          </div>
          <div className="cp c2">
            <p className="sp">Elephant Tusk</p>
            <h2 className="big">
              <span>Interiors</span>
              <span>Beyond</span>
              <span>Imagination</span>
            </h2>
            <figure className="cimg">
              <div className="in3" style={{ backgroundImage: "url('/images/concept-elephant.webp')" }} />
            </figure>
          </div>
        </div>
        {/* forest backdrop: photo + soft veil so the text stays clean, then light rays */}
        <div className="cbg" aria-hidden="true">
          <div className="cbg-img" />
          <div className="cbg-veil" />
          <div className="cbg-rays" />
        </div>
        <StandingElephant ref={eleRef} />
        <canvas id="cw" ref={canvasRef} aria-hidden="true" />
        <div className="cside" aria-hidden="true">
          <span>Scroll</span>
          <i />
        </div>
      </section>
    </div>
  );
}
