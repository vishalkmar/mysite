/*
 * Page-level SEO for every public route. Keep in sync with the <Route>s in src/App.jsx
 * (scripts/seo-audit.mjs fails the build if a route is missing or metadata is duplicated).
 *
 *  path        URL path (no trailing slash except home)
 *  source      page component — used for the per-route build entry and sitemap lastmod
 *  title       full <title>; keep within ~60 characters
 *  description unique meta description; aim for 120–160 characters
 *  keyword     primary keyword this page targets (keyword map; one page per keyword)
 *  name        short name for breadcrumbs and the Service schema
 *  type        schema.org page type
 *  service     schema.org Service details for service pages
 */
import { areas, areaPath } from './areas.js';

export const routes = [
  {
    path: '/', source: 'src/Home.jsx', name: 'Home', type: 'WebPage', priority: 1.0, changefreq: 'weekly',
    title: 'NexaTech Innovation | Web, App & Software Development',
    description: 'NexaTech Innovation builds websites, mobile apps, custom software and AI products, plus UI/UX design, SEO and digital marketing for growing businesses.',
    keyword: 'web, app and software development company',
  },
  {
    path: '/about', source: 'src/AboutComponents/About.jsx', name: 'About Us', type: 'AboutPage', priority: 0.7, changefreq: 'monthly',
    title: 'About NexaTech Innovation | Our Team & How We Work',
    description: 'Meet NexaTech Innovation: a design, engineering and marketing team helping businesses launch websites, apps and software since 2025. See how we work.',
    keyword: 'about NexaTech Innovation',
  },
  {
    path: '/webdevelopment', source: 'src/webDevelopment/webDevelopment.jsx', name: 'Web Development', type: 'WebPage', priority: 0.9, changefreq: 'monthly',
    title: 'Web Development Company | Custom Websites & Web Apps',
    description: 'Custom web development with React, Next.js, Node.js, Laravel, WordPress and Shopify: business websites, online stores, SaaS platforms, portals and web apps.',
    keyword: 'web development company',
    service: { serviceType: 'Web development', category: 'Software development' },
  },
  {
    path: '/webdesign', source: 'src/WebDesign/webDesign.jsx', name: 'Web Design', type: 'WebPage', priority: 0.9, changefreq: 'monthly',
    title: 'Website Design Services | Modern, Responsive Web Design',
    description: 'Responsive website design for brands, startups and businesses: visual direction, landing pages, online stores and product sites designed to be used.',
    keyword: 'website design services',
    service: { serviceType: 'Website design', category: 'Design' },
  },
  {
    path: '/appdevelopment', source: 'src/appDevelopment/AppDevelopment.jsx', name: 'App Development', type: 'WebPage', priority: 0.9, changefreq: 'monthly',
    title: 'Mobile App Development | Flutter, React Native & PWA',
    description: 'Android, iOS and progressive web app development with Flutter and React Native, from AI assistants and bookings to e-commerce, fitness and social apps.',
    keyword: 'mobile app development company',
    service: { serviceType: 'Mobile app development', category: 'Software development' },
  },
  {
    path: '/softwaredevelopment', source: 'src/SoftwareDevelopment/softwareDevelopment.jsx', name: 'Software Development', type: 'WebPage', priority: 0.9, changefreq: 'monthly',
    title: 'Custom Software Development | CRM, ERP, SaaS & AI Tools',
    description: 'Custom software built around how your business works: CRM, ERP, booking engines, SaaS platforms, dashboards, workflow automation and AI copilots.',
    keyword: 'custom software development',
    service: { serviceType: 'Custom software development', category: 'Software development' },
  },
  {
    path: '/uiuxdesign', source: 'src/UiUxDesign/UiUxDevelopment.jsx', name: 'UI/UX Design', type: 'WebPage', priority: 0.8, changefreq: 'monthly',
    title: 'UI/UX Design Services | App, SaaS & Website Interfaces',
    description: 'User research, wireframes, prototypes and design systems for mobile apps, SaaS dashboards and websites, so people understand your product instantly.',
    keyword: 'UI UX design services',
    service: { serviceType: 'UI/UX design', category: 'Design' },
  },
  {
    path: '/seo', source: 'src/marketing/SEO/SEO.jsx', name: 'SEO Services', type: 'WebPage', priority: 0.8, changefreq: 'monthly',
    title: 'SEO Services | Technical, Local & On-Page SEO',
    description: 'SEO services that help the right customers find you: technical audits, keyword research, on-page optimisation, local SEO and content that ranks.',
    keyword: 'SEO services',
    service: { serviceType: 'Search engine optimization', category: 'Digital marketing' },
  },
  {
    path: '/socialmediamarketing', source: 'src/marketing/socialMediaMarketing/socialMediaMarketing.jsx', name: 'Social Media Marketing', type: 'WebPage', priority: 0.8, changefreq: 'monthly',
    title: 'Social Media Marketing Services | Instagram & Facebook',
    description: 'Social media strategy, creative content, reels, Instagram and Facebook ads, community management and reporting that grow your brand’s audience.',
    keyword: 'social media marketing services',
    service: { serviceType: 'Social media marketing', category: 'Digital marketing' },
  },
  {
    path: '/contentmarketing', source: 'src/marketing/contentMarketing/contentMarketing.jsx', name: 'Content Marketing', type: 'WebPage', priority: 0.8, changefreq: 'monthly',
    title: 'Content Marketing Services | SEO Content & Copywriting',
    description: 'Blog articles, SEO content, website copy, video scripts, newsletters and brand storytelling that build trust and bring in qualified traffic.',
    keyword: 'content marketing services',
    service: { serviceType: 'Content marketing', category: 'Digital marketing' },
  },
  {
    path: '/digitalmarketing', source: 'src/marketing/digitalMarketing/digitalMarketing.jsx', name: 'Digital Marketing', type: 'WebPage', priority: 0.8, changefreq: 'monthly',
    title: 'Digital Marketing Agency | SEO, Social Media & Paid Ads',
    description: 'Data-driven digital marketing across SEO, social media, content and paid advertising, with campaigns planned around measurable business goals.',
    keyword: 'digital marketing agency',
    service: { serviceType: 'Digital marketing', category: 'Digital marketing' },
  },
  {
    path: '/contact', source: 'src/contactComponents/contact.jsx', name: 'Contact Us', type: 'ContactPage', priority: 0.7, changefreq: 'yearly',
    title: 'Contact NexaTech Innovation | Start Your Project',
    description: 'Talk to NexaTech Innovation about your website, app, software or marketing project. Call +91 95407 92427 or email info@nexatechinnovation.in.',
    keyword: 'contact NexaTech Innovation',
  },
  {
    path: '/faqs', source: 'src/pages/faqs.jsx', name: 'FAQs', type: 'FAQPage', faq: true, priority: 0.5, changefreq: 'yearly',
    title: 'FAQs | NexaTech Innovation',
    description: 'Answers to common questions about our web, app and software development, design, SEO and digital marketing services, process and support.',
    keyword: 'NexaTech Innovation FAQs',
  },
  {
    path: '/privacy', source: 'src/pages/privacypolacy.jsx', name: 'Privacy Policy', type: 'WebPage', priority: 0.3, changefreq: 'yearly',
    title: 'Privacy Policy | NexaTech Innovation',
    description: 'How NexaTech Innovation collects, uses and protects the personal information you share through our website, contact forms and services.',
    keyword: 'privacy policy',
  },
  {
    path: '/termsandconditions', source: 'src/pages/termsandconditions.jsx', name: 'Terms and Conditions', type: 'WebPage', priority: 0.3, changefreq: 'yearly',
    title: 'Terms and Conditions | NexaTech Innovation',
    description: 'The terms and conditions that apply when you use the NexaTech Innovation website and engage us for design, development or marketing services.',
    keyword: 'terms and conditions',
  },
];

// Local landing pages: the /areas hub and one page per locality in East / North East Delhi
// (content in src/seo/areas.js, page in src/pages/AreaPage.jsx).
routes.push({
  path: '/areas', source: 'src/pages/AreasPage.jsx', name: 'Areas We Serve', type: 'CollectionPage', priority: 0.7, changefreq: 'monthly',
  title: 'Web & App Development in East Delhi | NexaTech Innovation',
  description: 'NexaTech Innovation builds websites, apps and software for businesses in Shahdara, Seelampur, Welcome, Jafrabad, Krishna Nagar and across East Delhi.',
  keyword: 'web development company East Delhi', og: 'contact',
});
for (const a of areas) {
  routes.push({
    path: areaPath(a.slug), source: 'src/pages/AreaPage.jsx', name: a.name, type: 'WebPage', priority: 0.7, changefreq: 'monthly',
    title: a.title || `Website & App Development in ${a.name}, Delhi | NexaTech`,
    description: `Website, app and software development in ${a.name}, Delhi by NexaTech Innovation, based nearby in Welcome. Websites from ₹6,999, ready in 2–15 days.`,
    keyword: `website development company in ${a.name}`,
    service: { serviceType: 'Website and app development', category: 'Software development' },
    area: a.slug,
    parent: { name: 'Areas We Serve', path: '/areas' },
    og: 'contact',
  });
}

// Portfolio screenshots shown on each page (for the image sitemap). Keep in sync with the
// page components: ProductExperience (productContent workIds), DesignExperience, AppWork, UiUxDevelopment.
const portfolio = {
  '/webdevelopment': ['seychelles', 'cyphermind', 'callingkaro', 'devshay', 'shriyamuna', 'xclusiveoman', 'mcti', 'reconnct', 'talklink'],
  '/softwaredevelopment': ['cyphermind', 'seychelles', 'xclusiveoman', 'mcti', 'reconnct'],
  '/webdesign': ['shriyamuna', 'cyphermind', 'devshay', 'seychelles', 'mcti', 'callingkaro', 'talklink', 'xclusiveoman'],
  '/appdevelopment': ['callingkaro', 'talklink', 'reconnct', 'seychelles', 'cyphermind', 'mcti'],
  '/uiuxdesign': ['cyphermind', 'seychelles', 'shriyamuna', 'devshay', 'mcti'],
};
for (const r of routes) r.portfolio = portfolio[r.path] || [];

// Each page shares its own 1200×630 card from public/og/ (scripts/generate-og-images.mjs).
export const ogSlug = (path) => (path === '/' ? 'home' : path.slice(1));
for (const r of routes) {
  // Local area pages reuse an existing card (r.og) instead of needing their own image.
  r.image = { path: `/og/${r.og || ogSlug(r.path)}.jpg`, width: 1200, height: 630, alt: `${r.name} — NexaTech Innovation` };
}

// Shown for unknown URLs. Served with a real 404 status and never indexed.
export const notFoundRoute = {
  path: null, name: 'Page not found', type: 'WebPage', noindex: true,
  title: 'Page Not Found | NexaTech Innovation',
  description: 'The page you are looking for does not exist or has moved. Explore NexaTech Innovation’s web, app, software and digital marketing services.',
};

// Old URLs that must permanently redirect (301) to their current page.
export const legacyRedirects = [
  ['/hometwo', '/'],
  ['/logodesign', '/webdesign'],
];

export const normalizePath = (pathname = '/') => {
  const clean = pathname.split(/[?#]/)[0].replace(/\/{2,}/g, '/').replace(/\/+$/, '').toLowerCase();
  return clean || '/';
};

export const findRoute = (pathname) => routes.find((r) => r.path === normalizePath(pathname)) || null;
