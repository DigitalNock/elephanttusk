import InnerPage from '@/components/InnerPage';

export const metadata = {
  title: "Trusted by owners, builders and brands | Elephant Tusk",
  description: "The developers, hotels, retailers and homeowners we have built for.",
};

export default function ClientsPage() {
  return (
    <InnerPage
      eyebrow="Our Clients"
      title="Trusted by owners, builders and brands"
      intro="The developers, hotels, retailers and homeowners we have built for."
      image="/images/hero/hero-2.webp"
    >
      {/* TODO: build out this page's sections here */}
    </InnerPage>
  );
}
