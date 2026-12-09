import Link from 'next/link';
import InnerPage from '@/components/InnerPage';
import { PROJECT_PAGES, projectsByStatus } from '@/lib/projects';

export const metadata = {
  title: 'Projects | Elephant Tusk',
  description: 'Completed and on-going residential, commercial and interior projects by Elephant Tusk in Bengaluru.',
};

/** /projects: two big cards leading to the completed and on-going pages. */
export default function ProjectsPage() {
  return (
    <InnerPage
      eyebrow="Projects"
      title="Our Projects"
      intro="From the first plan to the final finish, delivered by one team."
      image="/images/project-poster.webp"
    >
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
        {Object.entries(PROJECT_PAGES).map(([key, pg]) => (
          <Link
            key={key}
            href={pg.path}
            className="group relative flex aspect-[4/3] items-end overflow-hidden rounded-2xl text-white"
          >
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.7,.2,1)] group-hover:scale-[1.06]"
              style={{ backgroundImage: `url('${pg.banner}')` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
            <div className="relative p-7 md:p-9">
              <p className="text-[.75rem] font-medium uppercase tracking-[.2em] text-[#d2a465]">
                {projectsByStatus(key).length} projects
              </p>
              <h2 className="mt-2 font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-tight">{pg.title}</h2>
              <p className="mt-2 max-w-[24rem] text-white/80">{pg.intro}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-[.78rem] font-medium uppercase tracking-[.18em] text-[#d2a465] transition-colors group-hover:text-white">
                View projects <span aria-hidden="true">&rarr;</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </InnerPage>
  );
}