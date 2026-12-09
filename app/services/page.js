import Link from 'next/link';
import SiteShell from '@/components/SiteShell';
import { SERVICE_GROUPS, serviceHref, servicesInGroup } from '@/lib/innerservice';
import './services.css';

export const metadata = {
  title: 'Our Services | Elephant Tusk',
  description:
    'Residential, commercial and interior projects, marble, granite and tiles, furniture, paint and glass, plus supply and application of plaster, adhesives, waterproofing and grouts.',
};

/** /services: every service, grouped, each card opening its inner page. */
export default function ServicesPage() {
  return (
    <SiteShell>
      <div className="sv">
        <section className="sv-hero sv-hero-sm" aria-labelledby="svx-t">
          <div className="sv-hero-img" style={{ backgroundImage: "url('/images/hero/hero-1.webp')" }} aria-hidden="true" />
          <div className="sv-in">
            <div className="sv-crumb" role="navigation" aria-label="Breadcrumb">
              <Link href="/">Home</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Services</span>
            </div>
            <h1 id="svx-t">Our Services</h1>
            <p className="sv-lead">Complete construction and interiors, under one roof.</p>
          </div>
        </section>

        {SERVICE_GROUPS.map((g) => (
          <section key={g.key} className="svx-g" aria-labelledby={`svx-${g.key}`}>
            <h2 id={`svx-${g.key}`}>{g.label}</h2>
            <div className="svx-cards">
              {servicesInGroup(g.key).map((s) => (
                <Link key={s.slug} href={serviceHref(s.slug)} className="svx-c">
                  <div className="svx-img" style={{ backgroundImage: `url('${s.banner}')` }} />
                  <h3>{s.title}</h3>
                  <p>{s.lead}</p>
                  <span className="svx-more">Know more &rarr;</span>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
    </SiteShell>
  );
}