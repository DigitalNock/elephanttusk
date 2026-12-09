import Link from 'next/link';
import SiteShell from './SiteShell';
import { ROUTES } from '@/lib/routes';
import { SITE } from '@/lib/site';
import './InnerPage.css';

/**
 * Starter layout for inner pages (About, Clients, Career, Contact, Projects ...):
 * the site's navbar and footer, a half-height banner, your content, optional full-width
 * sections (topFullWidth above the content, fullWidth below it), and an enquiry strip.
 */
export default function InnerPage({ eyebrow, title, intro, image, children, topFullWidth, fullWidth, cta = true }) {
  return (
    <SiteShell>
      <section className="ipg-hero" style={image ? { '--ipg-img': `url('${image}')` } : undefined}>
        <div className="ipg-hero-in">
          <div className="ipg-crumb" role="navigation" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{eyebrow || title}</span>
          </div>
          <h1>{title}</h1>
          {intro && <p className="ipg-intro">{intro}</p>}
        </div>
      </section>

      {/* edge-to-edge sections right under the banner, e.g. <ContactCards /> */}
      {topFullWidth}

      <div className="ipg-body">
        {children || <p className="ipg-soon">Detailed content for this page is coming soon.</p>}
      </div>

      {/* edge-to-edge sections (no side padding / max-width), e.g. <VisionMission /> */}
      {fullWidth}

      {cta && (
        <section className="ipg-cta">
          <h2>Planning something similar?</h2>
          <div>
            <a href={`tel:${SITE.phoneRaw}`} className="mbtn mbtn-light">Call {SITE.phone}</a>
            <Link href={ROUTES.contact} className="mbtn mbtn-light">Send an enquiry</Link>
          </div>
        </section>
      )}
    </SiteShell>
  );
}