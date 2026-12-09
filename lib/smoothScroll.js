'use client';

/**
 * Lightweight smooth scrolling (a small Lenis-style engine, no extra package).
 *
 * - Mouse wheel / trackpad scrolling eases toward its target instead of jumping
 *   in ~100px steps.
 * - Runs on GSAP's ticker and updates ScrollTrigger in the same frame, so every
 *   scroll animation on the site moves in step with the page (no 1-frame lag).
 * - Uses the real window scroll, so position: sticky sections, anchors, the
 *   browser scrollbar, keyboard and find-in-page all keep working.
 * - Touch screens keep their native momentum scrolling (already smooth).
 * - Off for people who ask for reduced motion.
 */
import { gsap, ScrollTrigger } from './gsap';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/** true if `el` (or a parent) can scroll itself in the wheel's direction, e.g. a dialog or textarea */
function canScrollInside(el, dy) {
  while (el && el !== document.body && el !== document.documentElement) {
    if (el.hasAttribute?.('data-native-scroll')) return true;
    const st = getComputedStyle(el);
    if (/(auto|scroll)/.test(st.overflowY) && el.scrollHeight > el.clientHeight + 1) {
      if (dy < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
    }
    el = el.parentElement;
  }
  return false;
}

export function createSmoothScroll({ smoothness = 0.1, wheelMultiplier = 1 } = {}) {
  let target = window.scrollY;
  let current = window.scrollY;
  let moving = false;
  let selfScroll = false;
  let maxY = 0;

  const measure = () => {
    maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  };
  measure();

  const onWheel = (e) => {
    if (e.ctrlKey || e.defaultPrevented) return; // pinch / ctrl+wheel zoom
    // a modal or the mobile menu has locked the page
    if (getComputedStyle(document.documentElement).overflowY === 'hidden') return;
    if (getComputedStyle(document.body).overflowY === 'hidden') return;
    let dy = e.deltaY;
    if (e.deltaMode === 1) dy *= 16; // lines
    else if (e.deltaMode === 2) dy *= window.innerHeight; // pages
    if (!dy || canScrollInside(e.target, dy)) return;
    e.preventDefault();
    if (!moving) target = current = window.scrollY;
    measure();
    target = clamp(target + dy * wheelMultiplier, 0, maxY);
    moving = true;
  };

  // keyboard, scrollbar drag, anchor jumps and code that calls window.scrollTo
  const onScroll = () => {
    if (selfScroll) return;
    if (!moving) target = current = window.scrollY;
  };
  // grabbing the scrollbar / clicking a link while gliding: hand control back
  const stop = () => {
    moving = false;
    target = current = window.scrollY;
  };
  const onKey = (e) => {
    if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' ', 'Spacebar'].includes(e.key)) stop();
  };

  const tick = (_time, deltaMs) => {
    if (!moving) return;
    // frame-rate independent easing (same feel on 60Hz and 144Hz screens)
    const k = 1 - Math.pow(1 - smoothness, (deltaMs || 16.7) / 16.7);
    current += (target - current) * k;
    if (Math.abs(target - current) < 0.4) {
      current = target;
      moving = false;
    }
    selfScroll = true;
    window.scrollTo(0, current);
    selfScroll = false;
    ScrollTrigger.update(); // animations follow in this same frame
  };

  window.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('pointerdown', stop, { passive: true });
  window.addEventListener('keydown', onKey);
  window.addEventListener('resize', measure);
  ScrollTrigger.addEventListener('refresh', measure);
  gsap.ticker.add(tick);
  document.documentElement.classList.add('ss-on');

  return {
    /** glide to a position (used by in-page links) */
    scrollTo(y) {
      measure();
      if (!moving) current = window.scrollY;
      target = clamp(y, 0, maxY);
      moving = true;
    },
    /** stop and sync to wherever the page is now (e.g. after a route change) */
    reset: stop,
    destroy() {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pointerdown', stop);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', measure);
      ScrollTrigger.removeEventListener('refresh', measure);
      gsap.ticker.remove(tick);
      document.documentElement.classList.remove('ss-on');
    },
  };
}
