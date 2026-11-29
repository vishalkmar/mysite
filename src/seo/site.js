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
  // Shown publicly on the Contact page and in the footer.
  address: {
    streetAddress: 'R-11 Welcome, Shahdara',
    addressLocality: 'North East Delhi',
    addressRegion: 'Delhi',
    postalCode: '110053',
    addressCountry: 'IN',
  },
  knowsAbout: ['Web development', 'Website design', 'Mobile app development', 'Custom software development', 'UI/UX design', 'Search engine optimization', 'Social media marketing', 'Content marketing', 'Digital marketing'],
  // Brand profiles for Organization.sameAs and the social sidebar. Add YouTube, X and a
  // LinkedIn company page here once they exist (e.g. 'https://www.youtube.com/@nexatechinnovation').
  sameAs: [
    'https://www.instagram.com/nexatechinnovation',
    'https://www.facebook.com/nexatechinnovation',
  ],
  twitterHandle: '', // e.g. '@nexatechinnovation' once the X profile exists
  themeColor: '#020617',
};

export const absoluteUrl = (pathname = '/') => site.url + (pathname === '/' ? '/' : pathname);
