import InnerPage from '@/components/InnerPage';

export const metadata = {
  title: "Testimonials | Elephant Tusk",
  description: "What homeowners, builders and brands say about working with us.",
};

export default function TestimonialsPage() {
  return (
    <InnerPage
      eyebrow="Client Stories"
      title="Testimonials"
      intro="What homeowners, builders and brands say about working with us."
      image="/images/hero/hero-3.webp"
    >
      {/* TODO: build out this page's sections here */}
    </InnerPage>
  );
}
