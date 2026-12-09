import InnerPage from '@/components/InnerPage';
import Career from '@/components/Career';

export const metadata = {
  title: 'Careers | Elephant Tusk',
  description:
    'Join Elephant Tusk in Bengaluru: site supervisors, interior designers, marble and tile fitters, carpenters, painters, glass installers, plaster and waterproofing applicators.',
};

export default function CareerPage() {
  return (
    <InnerPage
      eyebrow="Career"
      title="Build with us"
      intro="Designers, fitters, carpenters, painters and site teams who take pride in a clean finish."
      image="/images/hero/hero-3.webp"
      cta={false}
    >
      <Career />
    </InnerPage>
  );
}