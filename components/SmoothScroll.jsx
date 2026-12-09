'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { createSmoothScroll } from '@/lib/smoothScroll';
import { prefersReducedMotion } from '@/lib/gsap';

/**
 * Turns on smooth wheel scrolling for the whole site. Placed once in app/layout.jsx.
 * Desktop mouse/trackpad only: touch screens keep their own native momentum.
 */
export default function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (prefersReducedMotion()) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    const ss = createSmoothScroll({ smoothness: 0.1 });
    window.__smoothScroll = ss;
    return () => {
      ss.destroy();
      delete window.__smoothScroll;
    };
  }, []);

  // new page: drop any glide that was still running and start from the new position
  useEffect(() => {
    window.__smoothScroll?.reset();
  }, [pathname]);

  return null;
}
