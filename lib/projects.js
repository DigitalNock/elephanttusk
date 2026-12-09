/* =====================================================================
   PROJECTS: content for /projects/completed and /projects/ongoing.

   ⚠ SAMPLE ENTRIES: the projects below are placeholders that reuse the
   site's existing photos. Replace titles, locations, text and images with
   the client's real projects before going live.

   Fields
   - status:   'completed' | 'ongoing'
   - service:  a slug from lib/innerservice.js (used for the filter + link)
   - images:   first image is the cover; add as many as you like
   - scope:    short list of the work done (optional)
   - year:     completion year, completed projects only (optional)
   - progress: 0-100, ongoing projects only (optional, shows a progress bar)
   - expected: expected completion text, ongoing only (optional)
   ===================================================================== */

const IMG = '/images';
const CCS = `${IMG}/complete-construction-solutions`;

export const PROJECTS = [
  /* ---------- completed (samples) ---------- */
  {
    slug: 'contemporary-villa',
    status: 'completed',
    title: 'Contemporary Villa',
    service: 'residential',
    location: 'Bengaluru',
    summary: 'A family villa designed, built and finished by one team, from the facade to the furniture.',
    scope: ['Design & build', 'Marble flooring', 'Furniture', 'Paint'],
    images: [`${IMG}/hero/hero-1.webp`, `${IMG}/place-to-build/residential.webp`, `${IMG}/hero/hero-3.webp`],
  },
  {
    slug: 'marble-living-room',
    status: 'completed',
    title: 'Marble Living Room',
    service: 'marble-granite-tiles',
    location: 'Bengaluru',
    summary: 'Italian-style marble flooring with cove lighting and a warm, layered finish.',
    scope: ['Marble flooring', 'False ceiling', 'Lighting'],
    images: [`${IMG}/what-we-build/marble-granite-and-tiles.webp`, `${IMG}/hero/hero-3.webp`],
  },
  {
    slug: 'retail-showroom',
    status: 'completed',
    title: 'Retail Showroom',
    service: 'commercial',
    location: 'Bengaluru',
    summary: 'A glass-fronted showroom fitted out for display, footfall and easy upkeep.',
    scope: ['Shopfront', 'Glass partitions', 'Flooring', 'Paint'],
    images: [`${IMG}/place-to-build/commercial.webp`, `${IMG}/service-commercial.webp`],
  },
  {
    slug: 'apartment-interiors',
    status: 'completed',
    title: 'Apartment Interiors',
    service: 'interiors',
    location: 'Bengaluru',
    summary: 'Complete interiors for an apartment: living, dining and a panelled TV wall.',
    scope: ['Space planning', 'Wall panelling', 'Furniture', 'Lighting'],
    images: [`${IMG}/place-to-build/interior.webp`, `${IMG}/what-we-build/interiors.webp`, `${IMG}/abt-us.webp`],
  },
  {
    slug: 'made-to-measure-living',
    status: 'completed',
    title: 'Made-to-measure Living',
    service: 'furniture',
    location: 'Bengaluru',
    summary: 'Custom sofa, storage and TV units built to fit the room exactly.',
    scope: ['Furniture', 'Storage', 'Finishes'],
    images: [`${IMG}/what-we-build/furniture.webp`, `${IMG}/service-interiors.webp`],
  },
  {
    slug: 'office-glass-partitions',
    status: 'completed',
    title: 'Office Glass Partitions',
    service: 'paint-glass-partitions',
    location: 'Bengaluru',
    summary: 'Glass cabins and meeting rooms with a fresh paint finish across the floor.',
    scope: ['Glass partitions', 'Paint'],
    images: [`${IMG}/what-we-build/paint-and-glass-partitions.webp`, `${IMG}/hero/hero-2.webp`],
  },

  /* ---------- ongoing (samples) ---------- */
  {
    slug: 'commercial-building-finishes',
    status: 'ongoing',
    title: 'Commercial Building Finishes',
    service: 'turnkey-application-services',
    location: 'Bengaluru',
    summary: 'Turnkey plastering, waterproofing and tile fixing across a commercial building.',
    scope: ['Plaster', 'Waterproofing', 'Tile fixing'],
    images: [`${CCS}/turnkey-application-services.webp`, `${CCS}/gypsum-and-ready-mix-plaster.webp`],
  },
  {
    slug: 'terrace-waterproofing',
    status: 'ongoing',
    title: 'Terrace Waterproofing',
    service: 'waterproofing',
    location: 'Bengaluru',
    summary: 'Roof and terrace waterproofing ahead of the monsoon.',
    scope: ['Surface preparation', 'Membrane', 'Coating'],
    images: [`${CCS}/waterproofing.webp`],
  },
  {
    slug: 'residence-flooring',
    status: 'ongoing',
    title: 'Residence Flooring',
    service: 'marble-granite-tiles',
    location: 'Bengaluru',
    summary: 'Large-format tile and stone flooring for a new residence.',
    scope: ['Tile adhesive', 'Large-format tiles', 'Grouting'],
    images: [`${CCS}/tile-adhesives.webp`, `${CCS}/grouts-and-construction-chemicals.webp`],
  },
];

export const PROJECT_PAGES = {
  completed: {
    path: '/projects/completed',
    label: 'Completed Projects',
    title: 'Completed Projects',
    intro: 'Homes, offices and showrooms we have designed, built and handed over.',
    banner: `${IMG}/hero/hero-1.webp`,
  },
  ongoing: {
    path: '/projects/ongoing',
    label: 'On-going Projects',
    title: 'On-going Projects',
    intro: 'Work our crews are on site with right now.',
    banner: `${CCS}/turnkey-application-services.webp`,
  },
};

export const projectsByStatus = (status) => PROJECTS.filter((p) => p.status === status);
