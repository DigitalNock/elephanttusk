import InnerPage from '@/components/InnerPage';
import About from '@/components/About';
import VisionMission from '@/components/VisionMission';

export const metadata = {
  title: 'About Us | Elephant Tusk',
  description: 'One crew of designers, stone fitters, carpenters and painters, from the first sketch to the final coat.',
};

export default function AboutPage() {
  return (
    <InnerPage
      eyebrow="About Us"
      title="About Elephant Tusk"
      intro="Complete construction and interiors studio in Bengaluru: marble, granite, tiles, furniture, paint and glass, under one roof."
      image="/images/abt-us.webp"
      fullWidth={<VisionMission />}
    >
      {/* the same About section as the home page, without its "More about us" button */}
      <About showMore={false} />
    </InnerPage>
  );
}