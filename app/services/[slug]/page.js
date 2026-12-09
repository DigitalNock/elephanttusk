import { notFound } from 'next/navigation';
import SiteShell from '@/components/SiteShell';
import ServiceDetail from '@/components/ServiceDetail';
import { SERVICES, getService } from '@/lib/innerservice';


// build one page per service at build time; any other slug is a 404
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return {
    title: `${s.title} in Bengaluru | Elephant Tusk`,
    description: s.lead,
    openGraph: { title: `${s.title} | Elephant Tusk`, description: s.lead, images: [s.banner] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  return (
    <SiteShell>
      <ServiceDetail service={service} />
    </SiteShell>
  );
}