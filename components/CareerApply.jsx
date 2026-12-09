'use client';

import { useSite } from './SiteProvider';

/** Opens the site's enquiry popup with "Career / Job enquiry" selected. */
export default function CareerApply({ children = 'Apply now' }) {
  const { openEnquiry } = useSite();
  return (
    <button type="button" className="btn" onClick={() => openEnquiry('Career / Job enquiry')}>
      {children}
    </button>
  );
}
