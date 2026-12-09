/* =====================================================================
   SERVICE INNER PAGES: all content for /services/[slug] lives here.
   To add a service: copy one object, give it a new slug, edit the text.
   ===================================================================== */

const IMG = '/images';
const CCS = `${IMG}/complete-construction-solutions`;

/** Sidebar / overview groups, in display order. */
export const SERVICE_GROUPS = [
  { key: 'core', label: 'Our Core Services' },
  { key: 'build', label: 'What We Build' },
  { key: 'supply', label: 'Supply & Application' },
];

/* ---------- shared blocks ---------- */
const PROCESS_BUILD = [
  { t: 'Meet & visit', d: 'We listen to what you need, visit the site and take measurements.' },
  { t: 'Design & estimate', d: 'Layouts and a written quotation, confirmed before work begins.' },
  { t: 'Choose materials', d: 'Pick your stone, tiles, laminates, paint and glass with our team.' },
  { t: 'Build & finish', d: 'Our own fitters, carpenters and painters work to one shared schedule.' },
  { t: 'Hand over', d: 'A walkthrough of every space, snag fixes, then the keys back to you.' },
];

const PROCESS_SUPPLY = [
  { t: 'Site visit', d: 'We check the surfaces, the area and the conditions on site.' },
  { t: 'Recommend & quote', d: 'The right material for the job and a written quotation.' },
  { t: 'Supply to site', d: 'Material delivered to your site in the quantities agreed.' },
  { t: 'Apply', d: 'Our own crews apply it the way the manufacturer intends.' },
  { t: 'Check & hand over', d: 'We inspect the finished work with you before we leave.' },
];

export const WHY_US = [
  { t: 'One team, one contact', d: 'Design, stone, carpentry and paint under one roof. No hand-offs, no finger-pointing.' },
  { t: 'Crews on our payroll', d: 'The people who work on your site work for us, so quality stays consistent.' },
  { t: 'Material and labour together', d: 'We supply what we install, so there is one budget and one answer for every detail.' },
  { t: 'Clear paperwork', d: 'Written quotations and agreed payment milestones in your work order.' },
];

const FAQ_PRICE = {
  q: 'How is the price worked out?',
  a: 'After the site visit we share a detailed quotation based on the area, materials and finishes. It is an estimate until confirmed in writing before work begins.',
};
const FAQ_TIME = {
  q: 'How long does the work take?',
  a: 'It depends on the scope, site access, approvals and material availability. You get a schedule at the start and one person to call for updates.',
};
const FAQ_AREA = {
  q: 'Which areas do you work in?',
  a: 'Our studio is in Bommanahalli, Bengaluru. Call us on +91 9742477988 to check your location.',
};

/* ---------- services ---------- */
export const SERVICES = [
  /* ===== Our Core Services ===== */
  {
    slug: 'residential',
    group: 'core',
    title: 'Residential Living',
    menuLabel: 'Residential',
    eyebrow: 'Homes & Villas',
    lead: 'Villas, apartments and independent homes, designed, built and finished by one team that answers for every detail.',
    banner: `${IMG}/place-to-build/residential.webp`,
    intro: {
      heading: 'Homes shaped around the way you live',
      body: [
        'A home is lived in every day, so every surface has to look right and last. We plan the rooms around your family’s routine, then our own designers, stone fitters, carpenters and painters build it together, from the first sketch to the final coat of paint.',
        'Because we supply the marble, granite and tiles and make the furniture ourselves, you get one plan, one budget and one team to call.',
      ],
    },
    gallery: [
      { src: `${IMG}/hero/hero-1.webp`, alt: 'Contemporary villa exterior with landscaped garden' },
      { src: `${IMG}/hero/hero-3.webp`, alt: 'Living room with cove lighting and marble flooring' },
      { src: `${IMG}/service-interiors.webp`, alt: 'Bright living room with timber floor' },
      { src: `${IMG}/what-we-build/marble-granite-and-tiles.webp`, alt: 'Living room finished in marble' },
      { src: `${IMG}/what-we-build/furniture.webp`, alt: 'Living room with made-to-measure furniture' },
      { src: `${IMG}/place-to-build/interior.webp`, alt: 'Living and dining room with panelled TV wall' },
    ],
    features: {
      eyebrow: 'Room by room',
      heading: 'Spaces we design and build',
      items: [
        { name: 'Living & Dining', text: 'Feature walls, ceilings, lighting and stone floors that set the tone for the home.' },
        { name: 'Kitchen', text: 'Modular kitchens with granite or quartz counters, tiled dados and smart storage.' },
        { name: 'Bedrooms', text: 'Wardrobes, beds, study corners and soft, calm finishes.' },
        { name: 'Bathrooms', text: 'Waterproofed, tiled and fitted, with glass shower partitions.' },
        { name: 'Pooja Room', text: 'Marble, carved panels and warm lighting for a quiet corner.' },
        { name: 'Balconies & Utility', text: 'Durable flooring, storage and finishes that handle Bengaluru weather.' },
      ],
    },
    process: PROCESS_BUILD,
    faqs: [
      {
        q: 'Do you handle only interiors, or full construction too?',
        a: 'Both. We can take a home from plan to finish, or come in for interiors, stone and tiles, furniture, paint or glass work on their own.',
      },
      {
        q: 'Can I choose my own marble, granite or tiles?',
        a: 'Yes. You can select from our range with our team, and we cut, fit and finish whatever you choose.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'commercial',
    group: 'core',
    title: 'Commercial Spaces',
    menuLabel: 'Commercial',
    eyebrow: 'Offices & Retail',
    lead: 'Offices, showrooms and retail floors fitted out for your brand, your footfall and the way your team actually works.',
    banner: `${IMG}/place-to-build/commercial.webp`,
    intro: {
      heading: 'Workplaces and storefronts that look composed and work hard',
      body: [
        'A commercial space has to impress the people who walk in and work for the people who spend all day there. We plan around your brand, your footfall and your team’s routine, then fit out the space with our own crews.',
        'Glass partitions, flooring, paint, furniture and finishes come from one team on one schedule, so you deal with a single contact from start to handover.',
      ],
    },
    gallery: [
      { src: `${IMG}/hero/hero-2.webp`, alt: 'Glass-fronted commercial building lit at dusk' },
      { src: `${IMG}/place-to-build/commercial.webp`, alt: 'Retail showroom with full-height glass frontage' },
      { src: `${IMG}/service-commercial.webp`, alt: 'Multi-storey retail complex' },
      { src: `${IMG}/what-we-build/paint-and-glass-partitions.webp`, alt: 'Office with glass partition meeting room' },
    ],
    features: {
      eyebrow: 'What we fit out',
      heading: 'Spaces we deliver for businesses',
      items: [
        { name: 'Offices & Workspaces', text: 'Open desks, cabins and quiet rooms planned around how your team works.' },
        { name: 'Showrooms', text: 'Lighting, flooring and display areas that put your products first.' },
        { name: 'Retail Stores', text: 'Shopfronts and sales floors built for footfall and easy upkeep.' },
        { name: 'Reception & Lobbies', text: 'Stone, glass and finishes that make a strong first impression.' },
        { name: 'Meeting & Conference Rooms', text: 'Glass partitions, acoustics-friendly finishes and clean paintwork.' },
        { name: 'Cafeterias & Breakout Areas', text: 'Durable surfaces and furniture for spaces that see heavy use.' },
      ],
    },
    process: PROCESS_BUILD,
    faqs: [
      {
        q: 'Can you work around our business hours?',
        a: 'Tell us your opening hours and building access rules when we plan. We agree the work schedule with you before we start.',
      },
      {
        q: 'Do you handle glass partitions and flooring in the same project?',
        a: 'Yes. Partitions, flooring, paint and furniture are all done by our own crews on one schedule.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'interiors',
    group: 'core',
    title: 'Interior Craft',
    menuLabel: 'Interiors',
    eyebrow: 'Fit-out & Finishes',
    lead: 'Warm, considered rooms: timber, marble and granite, made-to-measure furniture and flawless paintwork.',
    banner: `${IMG}/place-to-build/interior.webp`,
    intro: {
      heading: 'Stone, wood, paint and glass, designed and fitted as one',
      body: [
        'Good interiors come from every material working together. We design the layout, ceilings, lighting and finishes as one plan, then build them with our own carpenters, stone fitters and painters.',
        'From a single room to a complete home or office, you get complete design and fit-out with one team answering for the result.',
      ],
    },
    gallery: [
      { src: `${IMG}/what-we-build/interiors.webp`, alt: 'Open living area with curved feature wall' },
      { src: `${IMG}/abt-us.webp`, alt: 'Living room with navy feature wall and brass lighting' },
      { src: `${IMG}/hero/hero-3.webp`, alt: 'Living room with cove lighting and marble flooring' },
      { src: `${IMG}/service-interiors.webp`, alt: 'Bright living room with timber floor' },
      { src: `${IMG}/what-we-build/furniture.webp`, alt: 'Living room with made-to-measure furniture' },
    ],
    features: {
      eyebrow: 'Inside every room',
      heading: 'What goes into our interiors',
      items: [
        { name: 'Space Planning', text: 'Layouts that make the most of every square foot.' },
        { name: 'False Ceilings & Lighting', text: 'Gypsum ceilings, cove lighting and fixtures planned together.' },
        { name: 'Wall Finishes & Panelling', text: 'Paint, textures, laminates and wooden panelling.' },
        { name: 'Flooring', text: 'Marble, granite, tiles and wood, supplied and laid by our fitters.' },
        { name: 'Made-to-measure Furniture', text: 'Wardrobes, kitchens, TV units and storage built for the room.' },
        { name: 'Glass & Partitions', text: 'Glass partitions and shower enclosures that open up a space.' },
      ],
    },
    process: PROCESS_BUILD,
    faqs: [
      {
        q: 'Can you do interiors for a space that is already built?',
        a: 'Yes. We work on new homes and offices as well as makeovers of existing spaces.',
      },
      {
        q: 'Do you do interiors for both homes and businesses?',
        a: 'Yes. We take on residential and commercial interiors with the same in-house team.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },

  /* ===== What We Build ===== */
  {
    slug: 'marble-granite-tiles',
    group: 'build',
    title: 'Marble, Granite & Tiles',
    eyebrow: 'What We Build',
    lead: 'Premium stone and tile supplied and installed by our own fitters.',
    banner: `${IMG}/what-we-build/marble-granite-and-tiles.webp`,
    intro: {
      heading: 'Stone and tile, supplied and fitted by one team',
      body: [
        'The stone is only as good as the way it is cut and laid. We help you choose marble, granite and tiles for each space, then our own fitters cut, lay and finish them so joints, levels and patterns come out right.',
        'Because we supply what we install, you have one person answering for both the material and the workmanship.',
      ],
    },
    gallery: [
      { src: `${IMG}/what-we-build/marble-granite-and-tiles.webp`, alt: 'Living room finished in marble' },
      { src: `${IMG}/hero/hero-3.webp`, alt: 'Marble floor in a living room' },
      { src: `${CCS}/tile-adhesives.webp`, alt: 'Large tiles being laid on adhesive' },
      { src: `${CCS}/grouts-and-construction-chemicals.webp`, alt: 'Tile joints being grouted' },
    ],
    features: {
      eyebrow: 'Where we use it',
      heading: 'Stone and tile work we take on',
      items: [
        { name: 'Flooring', text: 'Marble, granite and tile floors for homes, offices and showrooms.' },
        { name: 'Kitchen Countertops', text: 'Granite and stone counters cut to fit your kitchen.' },
        { name: 'Staircases & Steps', text: 'Treads, risers and skirting finished in stone.' },
        { name: 'Bathrooms', text: 'Wall and floor tiling over a properly waterproofed base.' },
        { name: 'Wall Cladding & Feature Walls', text: 'Stone and large-format tiles for statement walls.' },
        { name: 'Balconies & Outdoor Areas', text: 'Slip-resistant, weather-friendly stone and tiles.' },
      ],
    },
    process: PROCESS_BUILD,
    faqs: [
      {
        q: 'Can I choose my own marble, granite or tiles?',
        a: 'Yes. You can select from our range with our team, and we cut, fit and finish whatever you choose.',
      },
      {
        q: 'Do you also supply tile adhesive and grout?',
        a: 'Yes. Tile adhesives, grouts and waterproofing are part of our supply and application services.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'furniture',
    group: 'build',
    title: 'Furniture',
    eyebrow: 'What We Build',
    lead: 'Made-to-measure pieces built for how each space is used.',
    banner: `${IMG}/what-we-build/furniture.webp`,
    intro: {
      heading: 'Furniture made for the room it lives in',
      body: [
        'Ready-made furniture rarely fits a room perfectly. We design every piece around the space and the way you use it, then build it with our own carpenters so sizes, finishes and fittings match the rest of the interior.',
        'We make furniture for homes and for businesses, from wardrobes and kitchens to reception desks and workstations.',
      ],
    },
    gallery: [
      { src: `${IMG}/what-we-build/furniture.webp`, alt: 'Living room with made-to-measure sofa and units' },
      { src: `${IMG}/abt-us.webp`, alt: 'Living room with built-in shelving' },
      { src: `${IMG}/service-interiors.webp`, alt: 'Living room with custom furniture' },
      { src: `${IMG}/what-we-build/interiors.webp`, alt: 'Living area with TV unit and storage' },
    ],
    features: {
      eyebrow: 'What we make',
      heading: 'Made-to-measure pieces',
      items: [
        { name: 'Wardrobes', text: 'Built-in wardrobes with storage planned around what you own.' },
        { name: 'Modular Kitchens', text: 'Cabinets, tall units and counters sized to your kitchen.' },
        { name: 'Beds & Storage', text: 'Beds, side tables and storage units that match the room.' },
        { name: 'TV & Entertainment Units', text: 'Wall units and panelling with hidden wiring.' },
        { name: 'Study & Workstations', text: 'Desks and shelving for home offices and workplaces.' },
        { name: 'Office & Reception Furniture', text: 'Reception desks, cabins and meeting tables.' },
      ],
    },
    process: PROCESS_BUILD,
    faqs: [
      {
        q: 'Is every piece made to measure?',
        a: 'Yes. We measure the space and design each piece to fit it.',
      },
      {
        q: 'Can you match furniture to our existing interiors?',
        a: 'Yes. Share photos or let us visit, and we will match finishes and colours to the room.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'paint-glass-partitions',
    group: 'build',
    title: 'Paint & Glass Partitions',
    eyebrow: 'What We Build',
    lead: 'Paint supplied and applied cleanly, plus glass partitions that open up a room.',
    banner: `${IMG}/what-we-build/paint-and-glass-partitions.webp`,
    intro: {
      heading: 'Clean paintwork and glass that opens up a space',
      body: [
        'Paint and glass are often the last things a visitor notices and the first thing they remember. We supply and apply paint with proper surface preparation, so the finish stays even.',
        'Our glass partition work divides a space without closing it off, for offices, meeting rooms and bathrooms.',
      ],
    },
    gallery: [
      { src: `${IMG}/what-we-build/paint-and-glass-partitions.webp`, alt: 'Office with glass partitions and painted feature wall' },
      { src: `${IMG}/hero/hero-2.webp`, alt: 'Glass-fronted commercial building' },
      { src: `${IMG}/place-to-build/interior.webp`, alt: 'Freshly painted living and dining room' },
    ],
    features: {
      eyebrow: 'What we do',
      heading: 'Paint and glass work',
      items: [
        { name: 'Interior Painting', text: 'Walls and ceilings prepared, primed and painted.' },
        { name: 'Exterior Painting', text: 'Weather-resistant paint for building exteriors.' },
        { name: 'Texture & Feature Walls', text: 'Textures and accent colours for statement walls.' },
        { name: 'Office Glass Partitions', text: 'Glass walls that divide a floor and keep the light.' },
        { name: 'Cabins & Meeting Rooms', text: 'Glass cabins and conference rooms for workplaces.' },
        { name: 'Shower & Bathroom Glass', text: 'Glass shower partitions and enclosures.' },
      ],
    },
    process: PROCESS_BUILD,
    faqs: [
      {
        q: 'Do you supply the paint as well as apply it?',
        a: 'Yes. We supply and apply, so one team answers for both the material and the finish.',
      },
      {
        q: 'Do you do glass partitions for homes too?',
        a: 'Yes. Along with office partitions, we fit glass shower partitions and enclosures in homes.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },

  /* ===== Supply & Application ===== */
  {
    slug: 'gypsum-ready-mix-plaster',
    group: 'supply',
    title: 'Gypsum & Ready Mix Plaster',
    eyebrow: 'Supply & Application',
    lead: 'Smooth, consistent wall and ceiling finishes, supplied and applied by our own crews.',
    banner: `${CCS}/gypsum-and-ready-mix-plaster.webp`,
    intro: {
      heading: 'Smooth walls and ceilings, from the first coat',
      body: [
        'Every good paint finish starts with a good plaster. We supply gypsum and ready mix plaster and apply it with our own crews, so walls and ceilings come out smooth, level and ready for paint.',
        'One team handles the material and the application, so there is no gap between the supplier and the people on site.',
      ],
    },
    gallery: [
      { src: `${CCS}/gypsum-and-ready-mix-plaster.webp`, alt: 'Wall being plastered with a trowel' },
      { src: `${CCS}/turnkey-application-services.webp`, alt: 'Construction site with plastering and finishing work' },
      { src: `${IMG}/place-to-build/interior.webp`, alt: 'Finished interior walls and ceiling' },
    ],
    features: {
      eyebrow: 'What we supply and apply',
      heading: 'Plastering work',
      items: [
        { name: 'Gypsum Plaster', text: 'Smooth internal wall finishes ready for paint.' },
        { name: 'Ready Mix Plaster', text: 'Consistent pre-mixed plaster for walls.' },
        { name: 'Ceiling Plastering', text: 'Even ceiling surfaces for paint and lighting.' },
        { name: 'Surface Preparation', text: 'Cleaning and preparing the base before plastering.' },
        { name: 'Repairs & Patchwork', text: 'Fixing cracks and uneven areas on existing walls.' },
      ],
    },
    process: PROCESS_SUPPLY,
    faqs: [
      {
        q: 'Do you supply the plaster and apply it?',
        a: 'Yes. Our focus is supply together with application by our own crews, so the material is used the way it should be.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'tile-adhesives',
    group: 'supply',
    title: 'Tile Adhesives',
    eyebrow: 'Supply & Application',
    lead: 'A strong, lasting bond for tiles, marble and granite, matched to every surface.',
    banner: `${CCS}/tile-adhesives.webp`,
    intro: {
      heading: 'The bond that keeps every tile in place',
      body: [
        'Tiles and stone only last when they are fixed on the right adhesive. We match the adhesive to the tile, the surface and the area, whether that is a floor, a wall or a wet bathroom.',
        'We supply it and our own fitters apply it, so the fixing and the finish come from the same team.',
      ],
    },
    gallery: [
      { src: `${CCS}/tile-adhesives.webp`, alt: 'Large tiles being laid on adhesive' },
      { src: `${IMG}/what-we-build/marble-granite-and-tiles.webp`, alt: 'Finished marble floor' },
      { src: `${CCS}/grouts-and-construction-chemicals.webp`, alt: 'Tile joints being grouted' },
    ],
    features: {
      eyebrow: 'Where we use it',
      heading: 'Tile fixing we handle',
      items: [
        { name: 'Floor Tiles', text: 'Adhesive matched to the tile size and the floor base.' },
        { name: 'Wall Tiles', text: 'Firm fixing for kitchen, bathroom and feature walls.' },
        { name: 'Large-format Tiles & Slabs', text: 'Full-coverage fixing for big tiles and slabs.' },
        { name: 'Marble & Granite', text: 'Adhesives suited to natural stone.' },
        { name: 'Bathrooms & Wet Areas', text: 'Fixing over a waterproofed base.' },
      ],
    },
    process: PROCESS_SUPPLY,
    faqs: [
      {
        q: 'Why use tile adhesive instead of cement mortar?',
        a: 'Adhesive is made for the job and applied in a thin, even bed, which gives a consistent bond. Our team will recommend what suits your tiles and surface.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'waterproofing',
    group: 'supply',
    title: 'Waterproofing',
    eyebrow: 'Supply & Application',
    lead: 'Membranes and coatings for roofs, bathrooms and basements, applied with care.',
    banner: `${CCS}/waterproofing.webp`,
    intro: {
      heading: 'Keep water out before it becomes a problem',
      body: [
        'Leaks and damp are far harder to fix later than to prevent now. We supply waterproofing membranes and coatings and apply them on roofs, bathrooms and basements with our own crews.',
        'Each area is checked first so the right system goes on the right surface.',
      ],
    },
    gallery: [
      { src: `${CCS}/waterproofing.webp`, alt: 'Waterproof coating being rolled onto a terrace' },
      { src: `${CCS}/turnkey-application-services.webp`, alt: 'Building site with waterproofing work' },
    ],
    features: {
      eyebrow: 'Where we apply it',
      heading: 'Areas we waterproof',
      items: [
        { name: 'Roofs & Terraces', text: 'Coatings and membranes for exposed roofs.' },
        { name: 'Bathrooms & Toilets', text: 'Waterproofing under tiles before they are laid.' },
        { name: 'Basements', text: 'Protection for below-ground walls and floors.' },
        { name: 'Water Tanks & Sumps', text: 'Waterproofing for water storage areas.' },
        { name: 'Balconies & External Walls', text: 'Protection for surfaces exposed to rain.' },
      ],
    },
    process: PROCESS_SUPPLY,
    faqs: [
      {
        q: 'Can you waterproof an area that is already leaking?',
        a: 'Yes. We inspect the area first to understand where the water is coming from, then recommend the right treatment.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'grouts-construction-chemicals',
    group: 'supply',
    title: 'Grouts & Construction Chemicals',
    eyebrow: 'Supply & Application',
    lead: 'Grouts, sealants and repair chemicals that keep every joint clean and protected.',
    banner: `${CCS}/grouts-and-construction-chemicals.webp`,
    intro: {
      heading: 'Clean joints and protected surfaces',
      body: [
        'Grout lines and joints are where dirt and water get in first. We supply grouts, sealants and repair chemicals and apply them neatly, so tiled and stone surfaces stay clean and protected.',
        'Our crews pick the product for the area, from dry floors to wet bathrooms.',
      ],
    },
    gallery: [
      { src: `${CCS}/grouts-and-construction-chemicals.webp`, alt: 'Tile joints being grouted' },
      { src: `${CCS}/tile-adhesives.webp`, alt: 'Tiles being laid' },
      { src: `${IMG}/what-we-build/marble-granite-and-tiles.webp`, alt: 'Finished stone floor' },
    ],
    features: {
      eyebrow: 'What we supply and apply',
      heading: 'Products we work with',
      items: [
        { name: 'Tile Grouts', text: 'Joint filling for floor and wall tiles.' },
        { name: 'Sealants', text: 'Sealing joints, edges and gaps against water.' },
        { name: 'Repair Chemicals', text: 'Fixing cracks and damaged surfaces.' },
        { name: 'Re-grouting', text: 'Cleaning out and refilling old, stained joints.' },
      ],
    },
    process: PROCESS_SUPPLY,
    faqs: [
      {
        q: 'Can you re-grout old tiles?',
        a: 'Yes. We clean out the old grout and refill the joints, which refreshes the look of the floor or wall.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
  {
    slug: 'turnkey-application-services',
    group: 'supply',
    title: 'Turnkey Application Services',
    eyebrow: 'Supply & Application',
    lead: 'One team to plan, supply, apply and hand over, so you deal with a single contact.',
    banner: `${CCS}/turnkey-application-services.webp`,
    intro: {
      heading: 'Plan, supply, apply and hand over',
      body: [
        'Plaster, adhesives, waterproofing and grouts usually mean several suppliers and several crews. With our turnkey service, one team plans the work, supplies the materials, applies them and hands the site back to you.',
        'You deal with a single contact, one schedule and one quotation for the whole scope.',
      ],
    },
    gallery: [
      { src: `${CCS}/turnkey-application-services.webp`, alt: 'Building site with several finishing works' },
      { src: `${CCS}/gypsum-and-ready-mix-plaster.webp`, alt: 'Plastering work' },
      { src: `${CCS}/waterproofing.webp`, alt: 'Waterproofing work' },
      { src: `${CCS}/tile-adhesives.webp`, alt: 'Tile fixing work' },
      { src: `${CCS}/grouts-and-construction-chemicals.webp`, alt: 'Grouting work' },
    ],
    features: {
      eyebrow: 'What is included',
      heading: 'One scope, one team',
      items: [
        { name: 'Planning & Estimation', text: 'Site assessment and a single written quotation.' },
        { name: 'Material Supply', text: 'Plaster, adhesives, waterproofing and grouts to site.' },
        { name: 'Application by Our Crews', text: 'Each material applied by our own trained people.' },
        { name: 'Supervision & Quality Checks', text: 'One person overseeing the work on site.' },
        { name: 'Handover', text: 'A final walkthrough before the site is handed back.' },
      ],
    },
    process: PROCESS_SUPPLY,
    faqs: [
      {
        q: 'Who do we contact during the project?',
        a: 'You get one person who handles planning, supply and the crews, so every question goes to the same place.',
      },
      FAQ_PRICE,
      FAQ_TIME,
      FAQ_AREA,
    ],
  },
];

/* ---------- helpers ---------- */
export const serviceHref = (slug) => `/services/${slug}`;
export const getService = (slug) => SERVICES.find((s) => s.slug === slug);
export const servicesInGroup = (key) => SERVICES.filter((s) => s.group === key);
export const groupLabel = (key) => SERVICE_GROUPS.find((g) => g.key === key)?.label || '';