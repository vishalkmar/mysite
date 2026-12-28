/*
 * Builds the SEO <head> for a route: meta tags, social cards and JSON-LD.
 * One implementation for both places that need it:
 *   - build time: vite.config.js / scripts/build-route-pages.mjs write it into each route's HTML,
 *     so Google, WhatsApp, LinkedIn and Facebook see it without running JavaScript;
 *   - run time: SeoManager applies the same data on client-side navigation.
 */
import { site, sameAs, absoluteUrl } from './site.js';
import { notFoundRoute } from './routes.js';
import { faqCategories } from './faqs.js';
import { faqsByPath } from './pageFaqs.js';
import { answersByPath } from './answers.js';
import { areas, areaBySlug, areaPath } from './areas.js';

// A locality as a schema.org Place inside Delhi.
const place = (a) => ({ '@type': 'Place', name: `${a.name}, Delhi`, ...(a.alsoKnownAs?.length ? { alternateName: a.alsoKnownAs } : {}), containedInPlace: { '@type': 'City', name: 'Delhi' } });

const ROBOTS_INDEX = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const ROBOTS_NOINDEX = 'noindex, follow';
const ORG_ID = `${site.url}/#organization`;
const WEBSITE_ID = `${site.url}/#website`;

export function seoData(route) {
  const r = route || notFoundRoute;
  const canonical = r.path ? absoluteUrl(r.path) : null;
  const image = r.image || site.defaultImage;
  return {
    title: r.title,
    description: r.description,
    robots: r.noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX,
    canonical,
    image: { ...image, url: absoluteUrl(image.path) },
    jsonLd: r.noindex ? null : graph(r, canonical, image),
  };
}

function organization() {
  return {
    // ProfessionalService is a LocalBusiness: makes the address eligible for local results.
    '@type': ['Organization', 'ProfessionalService'],
    '@id': ORG_ID,
    name: site.name,
    alternateName: site.alternateNames,
    url: `${site.url}/`,
    logo: { '@type': 'ImageObject', url: absoluteUrl(site.logo) },
    image: absoluteUrl(site.defaultImage.path),
    description: site.description,
    email: site.email,
    telephone: site.telephone,
    foundingDate: site.foundingDate,
    address: { '@type': 'PostalAddress', ...site.address },
    // Local areas first (East / North East Delhi), then the whole country.
    areaServed: [...areas.map(place), { '@type': 'City', name: 'Delhi' }, { '@type': 'Country', name: site.areaServed }],
    priceRange: site.priceRange,
    geo: { '@type': 'GeoCoordinates', ...site.geo },
    hasMap: site.map,
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: site.openingHours.days, opens: site.openingHours.opens, closes: site.openingHours.closes }],
    knowsAbout: site.knowsAbout,
    sameAs,
    founder: { '@type': 'Person', name: site.founder.name, url: site.founder.url, sameAs: site.founder.sameAs },
    contactPoint: [{
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: site.telephone,
      email: site.email,
      availableLanguage: ['English', 'Hindi'],
    }],
  };
}

function graph(r, canonical, image) {
  const nodes = [
    organization(),
    { '@type': 'WebSite', '@id': WEBSITE_ID, url: `${site.url}/`, name: site.name, inLanguage: site.language, publisher: { '@id': ORG_ID } },
    {
      '@type': r.type || 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: r.title,
      description: r.description,
      inLanguage: site.language,
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': r.service ? `${canonical}#service` : ORG_ID },
      primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(image.path) },
      ...(r.path !== '/' ? { breadcrumb: { '@id': `${canonical}#breadcrumb` } } : {}),
    },
  ];
  if (r.path !== '/') {
    nodes.push({
      '@type': 'BreadcrumbList',
      '@id': `${canonical}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${site.url}/` },
        ...(r.parent ? [{ '@type': 'ListItem', position: 2, name: r.parent.name, item: absoluteUrl(r.parent.path) }] : []),
        { '@type': 'ListItem', position: r.parent ? 3 : 2, name: r.name, item: canonical },
      ],
    });
  }
  if (r.service) {
    nodes.push({
      '@type': 'Service',
      '@id': `${canonical}#service`,
      name: r.name,
      serviceType: r.service.serviceType,
      category: r.service.category,
      description: r.description,
      url: canonical,
      provider: { '@id': ORG_ID },
      areaServed: r.area ? place(areaBySlug[r.area]) : { '@type': 'Country', name: site.areaServed },
    });
  }
  // The /areas hub lists every local landing page.
  if (r.path === '/areas') {
    nodes.push({
      '@type': 'ItemList',
      '@id': `${canonical}#areas`,
      name: 'Areas we serve in East and North East Delhi',
      itemListElement: areas.map((a, i) => ({ '@type': 'ListItem', position: i + 1, name: `Website & app development in ${a.name}`, url: absoluteUrl(areaPath(a.slug)) })),
    });
  }
  // The FAQ section shown on a page (home and service pages), as its own FAQPage node.
  // ...plus the page's "Quick answers" (question headings with direct answers).
  const pageFaqs = [...(faqsByPath[r.path] || []), ...(answersByPath[r.path] || []).map((a) => [a.q, a.answer])];
  if (pageFaqs.length) {
    nodes.push({
      '@type': 'FAQPage',
      '@id': `${canonical}#faq`,
      url: canonical,
      isPartOf: { '@id': `${canonical}#webpage` },
      mainEntity: pageFaqs.map(([question, answer]) => ({
        '@type': 'Question',
        name: question,
        acceptedAnswer: { '@type': 'Answer', text: answer },
      })),
    });
  }
  if (r.faq) {
    // Questions and answers as structured data: Bing and AI assistants read these directly.
    const page = nodes.find((n) => n['@id'] === `${canonical}#webpage`);
    page.mainEntity = faqCategories.flatMap((c) => c.questions).map((q) => ({
      '@type': 'Question',
      name: q.question,
      acceptedAnswer: { '@type': 'Answer', text: q.answer },
    }));
  }
  return { '@context': 'https://schema.org', '@graph': nodes };
}

const esc = (v) => String(v).replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

/* Meta/link descriptors shared by the HTML renderer and the client updater. */
export function headTags(data) {
  const tags = [
    ['meta', { name: 'description', content: data.description }],
    ['meta', { name: 'robots', content: data.robots }],
    ['meta', { name: 'googlebot', content: data.robots }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: site.name }],
    ['meta', { property: 'og:locale', content: site.locale }],
    ['meta', { property: 'og:title', content: data.title }],
    ['meta', { property: 'og:description', content: data.description }],
    ['meta', { property: 'og:image', content: data.image.url }],
    ['meta', { property: 'og:image:secure_url', content: data.image.url }],
    ['meta', { property: 'og:image:width', content: String(data.image.width) }],
    ['meta', { property: 'og:image:height', content: String(data.image.height) }],
    ['meta', { property: 'og:image:alt', content: data.image.alt }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: data.title }],
    ['meta', { name: 'twitter:description', content: data.description }],
    ['meta', { name: 'twitter:image', content: data.image.url }],
    ['meta', { name: 'twitter:image:alt', content: data.image.alt }],
  ];
  if (site.twitterHandle) tags.push(['meta', { name: 'twitter:site', content: site.twitterHandle }]);
  if (data.canonical) {
    tags.push(['link', { rel: 'canonical', href: data.canonical }]);
    tags.push(['meta', { property: 'og:url', content: data.canonical }]);
  }
  return tags;
}

export function renderHead(route) {
  const data = seoData(route);
  const lines = [`<title>${esc(data.title)}</title>`];
  for (const [tag, attrs] of headTags(data)) {
    lines.push(`<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${esc(v)}"`).join(' ')} />`);
  }
  if (data.jsonLd) {
    // Escape "<" so content can never close the script element.
    lines.push(`<script type="application/ld+json" id="seo-jsonld">${JSON.stringify(data.jsonLd).replaceAll('<', '\\u003c')}</script>`);
  }
  return `<!--seo:start-->\n    ${lines.join('\n    ')}\n    <!--seo:end-->`;
}
