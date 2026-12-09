'use client';

/**
 * In-page navigation helpers. The arch services section registers a function
 * that returns the scroll position for each of its three slides.
 */
export const archNav = { yFor: null };
 

export const jump = (y) => {
  const top = Math.max(0, y);
  if (window.__smoothScroll) return window.__smoothScroll.scrollTo(top);
  window.scrollTo({ top, behavior: 'auto' });
};

export function navigateTo(target, index = 0) {
  if (target === 'top') return jump(0);
  if (target === 'slide') return jump(archNav.yFor ? archNav.yFor(index) : 0);
  const el = document.getElementById(target);
  if (el) jump(el.getBoundingClientRect().top + window.scrollY - 60);
}
