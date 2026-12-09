import InnerPage from '@/components/InnerPage';
import ProjectGallery from '@/components/ProjectGallery';
import { PROJECT_PAGES } from '@/lib/projects';

const PG = PROJECT_PAGES.ongoing;

export const metadata = {
  title: `${PG.title} | Elephant Tusk`,
  description: PG.intro,
};

export default function OngoingProjectsPage() {
  return (
    <InnerPage eyebrow={PG.label} title={PG.title} intro={PG.intro} image={PG.banner}>
      <ProjectGallery status="ongoing" />
    </InnerPage>
  );
}