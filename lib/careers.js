/* =====================================================================
   CAREER PAGE CONTENT: roles are drawn from the services in lib/innerservice.js.
   Edit, add or remove roles here; the list and the form's "Position" menu update together.
   `services` are slugs from lib/innerservice.js (shown as small links under each role).
   ===================================================================== */

export const ROLES = [
  {
    title: 'Site Supervisor',
    text: 'Runs day-to-day work on site: crews, materials and the schedule.',
    services: ['residential', 'commercial'],
  },
  {
    title: 'Interior Designer',
    text: 'Plans layouts, ceilings, lighting and finishes for homes and workplaces.',
    services: ['interiors'],
  },
  {
    title: 'Marble, Granite & Tile Fitter',
    text: 'Cuts, lays and finishes stone and tile, with clean joints and levels.',
    services: ['marble-granite-tiles', 'tile-adhesives', 'grouts-construction-chemicals'],
  },
  {
    title: 'Carpenter',
    text: 'Builds made-to-measure wardrobes, kitchens, TV units and storage.',
    services: ['furniture'],
  },
  {
    title: 'Painter',
    text: 'Prepares surfaces and applies even interior and exterior finishes.',
    services: ['paint-glass-partitions'],
  },
  {
    title: 'Glass Partition Installer',
    text: 'Fits office partitions, cabins and shower glass.',
    services: ['paint-glass-partitions'],
  },
  {
    title: 'Plaster Applicator',
    text: 'Applies gypsum and ready mix plaster on walls and ceilings.',
    services: ['gypsum-ready-mix-plaster'],
  },
  {
    title: 'Waterproofing Applicator',
    text: 'Applies membranes and coatings on roofs, bathrooms and basements.',
    services: ['waterproofing'],
  },
  {
    title: 'Project Coordinator',
    text: 'Plans supply, crews and handover for turnkey application jobs.',
    services: ['turnkey-application-services'],
  },
];

export const EXPERIENCE = ['Fresher', '1–3 years', '3–5 years', '5–10 years', '10+ years'];

/** Short reasons to join, taken from how the company works. */
export const PERKS = [
  'Join our in-house crews: the people on our sites work for us',
  'Residential, commercial and interior projects across Bengaluru',
  'Learn alongside designers, fitters, carpenters and painters on one team',
];