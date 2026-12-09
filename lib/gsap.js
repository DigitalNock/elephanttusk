'use client';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger),
  ScrollTrigger.config({ ignoreMobileResize: true });
}

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Fired once the preloader has finished and the hero is revealed. */
export const READY_EVENT = 'et:ready';

export const onSiteReady = (fn) => {
  if (typeof window === 'undefined') return () => {};
  if (window.__etReady) {
    fn();
    return () => {};
  }
  window.addEventListener(READY_EVENT, fn, { once: true });
  return () => window.removeEventListener(READY_EVENT, fn);
};

export const markSiteReady = () => {
  window.__etReady = true;
  window.dispatchEvent(new Event(READY_EVENT));
};

/** Smoothly tween the window scroll position with GSAP. */
export const tweenScrollTo = (y, duration = 0.9, ease = 'power2.inOut') => {
  const o = { y: window.scrollY };
  return gsap.to(o, {
    y,
    duration,
    ease,
    overwrite: true,
    onUpdate: () => window.scrollTo(0, o.y),
  });
};

export { gsap, ScrollTrigger };
