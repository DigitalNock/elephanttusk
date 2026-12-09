/* ===== INNER PAGE ROUTES: change a URL here and every button follows ===== */
const svc = (slug) => `/services/${slug}`;

export const ROUTES = {
  about: '/about',
  concept: '/concept',
  services: '/services',
  career: '/career',
  contact: '/contact',

  // our three core services (hero slides, "place to build" slider, navbar, footer)
  residential: svc('residential'),
  commercial: svc('commercial'),
  interiors: svc('interiors'),

  // what we build
  interiorWork: svc('interiors'),
  marble: svc('marble-granite-tiles'),
  furniture: svc('furniture'),
  paintGlass: svc('paint-glass-partitions'),

  // complete construction solutions (supply & application)
  gypsum: svc('gypsum-ready-mix-plaster'),
  tileAdhesives: svc('tile-adhesives'),
  waterproofing: svc('waterproofing'),
  grouts: svc('grouts-construction-chemicals'),
  turnkey: svc('turnkey-application-services'),

  projects: '/projects',
  projectsCompleted: '/projects/completed',
  projectsOngoing: '/projects/ongoing',
  testimonials: '/testimonials',
  clients: '/clients',
};