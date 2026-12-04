'use client';

import { useEffect, useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import { gsap, prefersReducedMotion } from '@/lib/gsap';
import { SITE } from '@/lib/site';

/* WhatsApp chat + back-to-top buttons. */
export default function FloatingButtons() {
  const [showUp, setShowUp] = useState(false);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowUp(window.scrollY > window.innerHeight * 0.8);
    const onResize = () => setSmall(window.innerWidth < 600);
    onScroll();
    onResize();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const toTop = () => {
    if (prefersReducedMotion()) return window.scrollTo(0, 0);
    const o = { y: window.scrollY };
    gsap.to(o, {
      y: 0,
      duration: Math.min(2.2, 0.8 + window.scrollY / 9000),
      ease: 'power3.inOut',
      onUpdate: () => window.scrollTo(0, o.y),
    });
  };

  const base = {
    pointerEvents: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: '50%', cursor: 'pointer', border: 0, padding: 0,
  };
  const wa = small ? 56 : 64;
  const up = small ? 48 : 56;

  return (
    <div
      className="fab"
      style={{
        position: 'fixed', right: '1.9rem', bottom: '1.4rem', zIndex: 2147483000, display: 'flex',
        flexDirection: 'column', alignItems: 'center', gap: '1.6rem', pointerEvents: 'none',
      }}
    >
      <a
        className="wa"
        href={`https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(SITE.whatsappText)}`}
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
        style={{ ...base, width: wa, height: wa, background: '#25d366', color: '#fff' }}
      >
        <FaWhatsapp size={34} aria-hidden="true" />
      </a>
      <button
        className="up"
        type="button"
        aria-label="Back to top"
        onClick={toTop}
        style={{
          ...base, width: up, height: up, background: '#d2a465', color: '#34241b',
          boxShadow: '0 14px 26px -10px rgba(0,0,0,.6)', transition: 'opacity .3s,transform .3s',
          opacity: showUp ? 1 : 0, visibility: showUp ? 'visible' : 'hidden', transform: 'none',
        }}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>
    </div>
  );
}
