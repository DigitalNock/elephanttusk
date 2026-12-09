/* ===== SITE DETAILS: change contact information here only ===== */
export const SITE = {
  name: 'Elephant Tusk',
  tagline: 'Interiors Beyond Imagination',
  address:
    '#270/2/21, 2nd Floor, Sir M V Road, Near Bhanu Nursing Home, Bommanahalli, Bengaluru - 560068.',
  phone: '+91 9742477988',
  phoneRaw: '+919742477988',
  email: 'harish@digitalnock.com',
  whatsapp: '919742477988',
  whatsappText: 'Hello Elephant Tusk, I would like to enquire about a project.',
  mapQuery: 'Sir M V Road, Bommanahalli, Bengaluru 560068',
  social: { facebook: '#', instagram: '#', youtube: '#', linkedin: '#' },
};

export const IMAGES = {
  logo: '/images/logo-badge.webp',
  fullLogo: '/images/logo-full.webp',
  projectPoster: '/images/project-poster.webp',
  projectVideo: '/videos/project.mp4',
};

export const ENQUIRY_TYPES = [
  'General enquiry',
  'Residential',
  'Commercial',
  'Interiors',
  'Marble, Granite & Tiles',
  'Furniture',
  'Paint supply & apply',
  'Glass partition work',
  'Career / Job enquiry',
];

export const LEGAL = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'We collect the details you share through our forms, such as your name, phone number, email and project information, only to respond to your enquiry and deliver our services.',
      `We do not sell your information. You can ask us to update or delete your details at any time by writing to ${SITE.email}.`,
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'Quotations are estimates based on the information provided and are confirmed in writing before work begins.',
      'Timelines depend on site access, approvals and material availability. Product warranties follow the respective manufacturer’s terms. Payment milestones are agreed in the work order.',
    ],
  },
};
