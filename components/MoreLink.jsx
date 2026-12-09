'use client';

import { forwardRef } from 'react';
import Link from 'next/link';

/**
 * "Know more" button that opens an inner page.
 * variant: 'dark' (ink outline, for light backgrounds) | 'light' (white outline, for photos)
 */
const MoreLink = forwardRef(function MoreLink(
  { href, children = 'Know more', variant = 'dark', className = '', ...rest },
  ref
) {
  return (
    <Link ref={ref} href={href} className={`mbtn mbtn-${variant} ${className}`.trim()} {...rest}>
      <span>{children}</span>
      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </Link>
  );
});

export default MoreLink;
