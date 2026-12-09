import InnerPage from '@/components/InnerPage';

export const metadata = {
  title: "Furniture | Elephant Tusk",
  description: "Made-to-measure pieces built for how each space is used.",
};

export default function FurniturePage() {
  return (
    <InnerPage
      eyebrow="What We Build"
      title="Furniture"
      intro="Made-to-measure pieces built for how each space is used."
      image="/images/what-we-build/furniture.webp"
    >
      {/* TODO: build out this page's sections here */}
    </InnerPage>
  );
}
