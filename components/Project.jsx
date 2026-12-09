'use client';

import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { IMAGES } from '@/lib/site';
import { NavLink } from './Navbar';
import { ROUTES } from '@/lib/routes';
import MoreLink from './MoreLink';

/* Featured project: autoplaying video that wipes in, pauses off-screen. */
export default function Project() {
  const ref = useRef(null);
  const boxRef = useRef(null);
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(true);
  const playingRef = useRef(true);

  useEffect(() => {
    const reduce = prefersReducedMotion();
    const v = videoRef.current;
    if (reduce) {
      v.removeAttribute('autoplay');
      v.pause();
      playingRef.current = false;
      setPlaying(false);
    } else {
      v.play().catch(() => {});
    }

    const io = new IntersectionObserver(
      (e) => {
        if (reduce) return;
        if (e[0].isIntersecting) {
          if (playingRef.current) v.play().catch(() => {});
        } else v.pause();
      },
      { threshold: 0.25 }
    );
    io.observe(boxRef.current);

    const ctx = gsap.context(() => {
      if (reduce) return;
      gsap.fromTo(boxRef.current, { clipPath: 'inset(0% 100% 0% 0%)' }, {
        clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power3.inOut',
        scrollTrigger: { trigger: ref.current, start: 'top 90%' },
      });
      gsap.from('.pjv .pvi,.pjv video', {
        scale: 1.2, duration: 1.8, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 90%' },
      });
      gsap.from('.pjt>*', {
        opacity: 0, y: 28, stagger: 0.12, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      });
    }, ref);

    return () => {
      io.disconnect();
      ctx.revert();
    };
  }, []);

  const toggle = () => {
    const v = videoRef.current;
    if (v.paused) {
      v.play().catch(() => {});
      playingRef.current = true;
      setPlaying(true);
    } else {
      v.pause();
      playingRef.current = false;
      setPlaying(false);
    }
  };

  return (
    <section id="proj" ref={ref} aria-label="Featured project">
      <div className="pjv" ref={boxRef}>
        <div className="pvi" style={{ backgroundImage: `url(${IMAGES.projectPoster})` }} />
        <video
          ref={videoRef}
          src={IMAGES.projectVideo}
          poster={IMAGES.projectPoster}
          muted
          loop
          playsInline
          autoPlay
          preload="metadata"
          aria-label="Featured project video"
        />
        <button className="pjbtn" aria-label="Pause or play video" onClick={toggle}>
          {playing ? 'Pause' : 'Play'}
        </button>
      </div>
      <div className="pjt">
        <p className="eb">Plan to build</p>
        <h2>From the first plan to the final finish, delivered by one team</h2>
        <dl>
          <div><dt>Scope</dt><dd>Interiors, marble &amp; tiles, furniture, paint and glass</dd></div>
          <div><dt>Type</dt><dd>Residential &amp; commercial</dd></div>
          <div><dt>Delivery</dt><dd>Supply and installation, all in house</dd></div>
        </dl>
        <div className="pjbs">
          <NavLink to="contact" className="pjb">Start your project</NavLink>
          <MoreLink href={ROUTES.projects}>View all projects</MoreLink>
        </div>
      </div>
    </section>
  );
}
