/*
 * Global SEO configuration — the single source of truth for brand details.
 * Used by the app (SeoManager) and by the build (vite.config.js, scripts/build-route-pages.mjs).
 * Plain JS only: no JSX or asset imports, so Node can import it too.
 *
 * Only add profiles and details that are real and verified. Google ignores (or
 * distrusts) placeholder links, so an empty field is better than a guessed one.
 */
export const site = {
  name: 'NexaTech Innovation',
  alternateNames: ['NexaTechInnovation', 'Nexa Tech Innovation', 'Nexatech Innovation'],
  url: 'https://nexatechinnovation.in', // canonical origin: https, no www, no trailing slash
  locale: 'en_IN',
  language: 'en-IN',
  description:
    'NexaTech Innovation builds websites, mobile apps, custom software and AI products, with UI/UX design, SEO and digital marketing for startups and growing businesses.',
  logo: '/logo.png',
  defaultImage: { path: '/og-image.jpg', width: 1200, height: 630, alt: 'NexaTech Innovation — web, app and software development' },
  email: 'info@nexatechinnovation.in',
  telephone: '+91-9540792427',
  foundingDate: '2025',
  // Where we work, and the entry price shown in the FAQs (keep the two in step).
  areaServed: 'India',
  priceRange: 'From ₹6,999',
  // Office: exact pin of the Google Maps place "Nexa Tech Innovation" (R-11 Welcome).
  geo: { latitude: 28.6761203, longitude: 77.2742254 },
  map: 'https://www.google.com/maps?cid=3131163998359571918',
  // Office hours, Monday to Saturday.
  openingHours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '10:00', closes: '19:00' },
  // Shown publicly on the Contact page and in the footer.
  address: {
    streetAddress: 'R-11 Welcome, Shahdara',
    addressLocality: 'North East Delhi',
    addressRegion: 'Delhi',
    postalCode: '110053',
    addressCountry: 'IN',
  },
  knowsAbout: ['Web development', 'Website design', 'Mobile app development', 'Custom software development', 'UI/UX design', 'Search engine optimization', 'Social media marketing', 'Content marketing', 'Digital marketing'],
  // Official brand profiles: Organization.sameAs (Google's "associated profiles") and the
  // footer / social sidebar icons.
  social: {
    linkedin: 'https://www.linkedin.com/company/110428582/',
    instagram: 'https://www.instagram.com/nexatechinnovation',
    facebook: 'https://www.facebook.com/nexatechinnovation',
    youtube: 'https://www.youtube.com/@NexaTechinnovation',
    x: 'https://x.com/nexatechinnovat',
    pinterest: 'https://www.pinterest.com/nexatechinnovation/',
  },
  // Company listings on directories: also Organization.sameAs and llms.txt, so search
  // engines and AI assistants connect them to this site. Add new listings here
  // (GoodFirms, Justdial, DesignRush…) once they are live.
  listings: {
    clutch: 'https://clutch.co/profile/nexatech-innovation',
    // Listing pending approval (Dec 2026): the URL goes live once GoodFirms approves it.
    // If the approved profile uses a different address, update it here.
    goodfirms: 'https://www.goodfirms.co/company/nexatech-innovation',
  },
  whatsapp: 'https://wa.me/919540792427',
  founder: {
    name: 'Vishal Kumar',
    url: 'https://www.linkedin.com/in/vishal-kumar-839490327/',
    sameAs: ['https://www.linkedin.com/in/vishal-kumar-839490327/', 'https://github.com/vishalkmar'],
  },
  twitterHandle: '@nexatechinnovat',
  themeColor: '#020617',
};

export const sameAs = [...Object.values(site.social), ...Object.values(site.listings)];

export const absoluteUrl = (pathname = '/') => site.url + (pathname === '/' ? '/' : pathname);
