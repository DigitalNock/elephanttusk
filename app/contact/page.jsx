import InnerPage from '@/components/InnerPage';
import ContactCards from '@/components/ContactCards';
import Contact from '@/components/Contact';

export const metadata = {
  title: 'Contact Us | Elephant Tusk',
  description: 'Call, email or visit Elephant Tusk in Bommanahalli, Bengaluru, or send an enquiry for your project.',
};

export default function ContactPage() {
  return (
    <InnerPage
      eyebrow="Contact Us"
      title="Let’s talk about your space"
      intro="Call us, write to us, or visit the studio. We will get back to you within one working day."
      image="/images/hero/hero-1.webp"
      topFullWidth={<ContactCards />}
      cta={false}
    >
      {/* the same enquiry form and map as the home page */}
      <Contact />
    </InnerPage>
  );
}