/*
 * Local areas we serve in East and North East Delhi — one landing page each
 * (src/pages/AreaPage.jsx, routes added in src/seo/routes.js), plus the /areas hub.
 * Plain JS (no JSX) so the build can import it for schema, sitemap and llms.txt.
 *
 * Each area keeps its own intro, local context and FAQs: pages must read as genuinely
 * about that locality, never as copies with the name swapped (Google treats those as
 * doorway pages). Only write facts that are true.
 */

const OFFICE = 'R-11 Welcome, Shahdara, North East Delhi 110053';

export const areas = [
  {
    slug: 'shahdara',
    name: 'Shahdara',
    alsoKnownAs: ['Shahdara Delhi', 'Shahdara district'],
    district: 'Shahdara',
    lead: 'Our office is in Welcome, right inside the Shahdara area, so for Shahdara businesses we are the local web team down the road, not an agency across the city.',
    context: 'Shahdara is one of the oldest trading areas of East Delhi, full of wholesale and retail shops, schools, clinics, coaching centres and family-run businesses. Many of them still rely on word of mouth and a WhatsApp number. A fast website, a Google-ready business page and simple online enquiries help them reach the next generation of customers searching on their phones.',
    focus: ['Business websites for shops, traders and wholesalers', 'Websites and admission enquiry forms for schools and coaching centres', 'Online stores with UPI and card payments', 'Local SEO so you appear in "near me" searches around Shahdara'],
    nearby: ['welcome-colony', 'seelampur', 'kanti-nagar', 'durgapuri', 'krishna-nagar'],
    faqs: [
      ['Do you have an office in Shahdara?', `Yes. NexaTech Innovation works from ${OFFICE}, inside the Shahdara area, so Shahdara clients can meet us in person to plan their website or app.`],
      ['How much does a website cost for a shop or business in Shahdara?', 'A basic business website starts at ₹6,999. The final price depends on what you need — pages, an online store, payments or custom features — and we give a fixed quote before starting.'],
      ['How fast can my Shahdara business go online?', 'Most websites are ready in 2 to 15 days, depending on complexity. A simple business website with your services, photos, map and WhatsApp button can go live in a couple of days.'],
      ['Can you help my Shahdara shop show up on Google?', 'Yes. We set up local SEO — page titles, your address and map, structured data and a sitemap — so people searching for your service in Shahdara can find you.'],
    ],
  },
  {
    slug: 'seelampur',
    name: 'Seelampur',
    alsoKnownAs: ['Seelampur Delhi'],
    district: 'North East Delhi',
    lead: 'Seelampur is our next-door neighbourhood: our office in Welcome is a few minutes away, so Seelampur traders and businesses can sit with us face to face.',
    context: 'Seelampur is known for its busy markets and wholesale trade, especially garments and denim, along with countless small manufacturers, retailers and service businesses. Wholesale buyers today search online before they visit. A product catalogue website, a WhatsApp enquiry flow and an online store let Seelampur businesses take orders from across Delhi and other cities, not just from walk-in customers.',
    focus: ['Product catalogue websites for wholesalers and manufacturers', 'Online stores and B2B order enquiry forms', 'WhatsApp and call buttons that turn visitors into orders', 'Instagram, Facebook and Google visibility for your brand'],
    nearby: ['welcome-colony', 'jafrabad', 'shastri-park', 'shahdara', 'maujpur'],
    faqs: [
      ['Is there a website development company near Seelampur?', `Yes. NexaTech Innovation is based at ${OFFICE}, next to Seelampur. We build websites, online stores and mobile apps for Seelampur businesses and can meet you in person.`],
      ['Can you build a catalogue or wholesale website for my Seelampur business?', 'Yes. We build product catalogue and wholesale websites with categories, photos, prices or "ask for price" buttons, and WhatsApp or form enquiries so buyers can order easily.'],
      ['What does a website cost in Seelampur?', 'A basic website starts at ₹6,999. Catalogues and online stores cost more depending on the number of products and features; we share a fixed quote after understanding your business.'],
      ['Do you also run social media and ads for Seelampur shops?', 'Yes. We manage Instagram and Facebook pages, create posts and reels, and run targeted ads to bring buyers to your shop or website.'],
    ],
  },
  {
    slug: 'welcome-colony',
    name: 'Welcome Colony',
    alsoKnownAs: ['Welcome', 'Welcome Delhi', 'Welcome Seelampur'],
    district: 'North East Delhi',
    lead: 'This is home: NexaTech Innovation works from R-11 Welcome. If your business is in Welcome or Welcome Colony, our team is literally around the corner.',
    context: 'Welcome sits at the heart of this part of Delhi, close to Seelampur, Shahdara and Jafrabad, with the Welcome metro station connecting the area to the rest of the city. Local shops, clinics, tutors, workshops and startups here can get the same quality of website, app and digital marketing that big brands get — from a team they can visit any day.',
    focus: ['Websites for local shops, clinics, tutors and service providers', 'Mobile apps and booking systems for growing businesses', 'Custom software, billing and inventory tools', 'Digital marketing to reach customers across Delhi'],
    nearby: ['seelampur', 'shahdara', 'jafrabad', 'kanti-nagar', 'shastri-park'],
    faqs: [
      ['Where exactly is NexaTech Innovation located?', `Our office is at ${OFFICE}. You can call or WhatsApp +91 95407 92427 to fix a time and meet us.`],
      ['Can I meet you in person before starting my project?', 'Yes. If you are in Welcome or nearby, you can visit our office or we can meet at your shop or business to understand what you need.'],
      ['What can you build for a business in Welcome?', 'Business websites, online stores, mobile apps for Android and iOS, booking and billing software, plus SEO and social media marketing.'],
      ['How much does it cost to start?', 'A basic website starts at ₹6,999, and most websites are ready in 2 to 15 days depending on complexity. Apps and custom software are quoted on your requirements.'],
    ],
  },
  {
    slug: 'jafrabad',
    name: 'Jafrabad',
    alsoKnownAs: ['Zafrabad', 'Jaffrabad', 'Jafrabad Delhi'],
    district: 'North East Delhi',
    lead: 'Jafrabad (also written Zafrabad) is a short ride from our office in Welcome, so Jafrabad businesses get a local team that can meet them whenever needed.',
    context: 'Jafrabad is a dense, busy neighbourhood with markets, small manufacturers, traders, clinics and service providers, linked by the Jafrabad metro station on the Pink Line. Most customers here now check a business on Google or Instagram before calling. A clear website with services, prices, photos, location and a WhatsApp button builds that first trust.',
    focus: ['Simple, fast business websites with WhatsApp and call buttons', 'Online stores for retailers and manufacturers', 'Google and Instagram presence for local shops', 'Mobile apps for delivery, bookings and orders'],
    nearby: ['maujpur', 'seelampur', 'welcome-colony', 'babarpur', 'shastri-park'],
    faqs: [
      ['Is there a website designer near Jafrabad (Zafrabad)?', `Yes. NexaTech Innovation works from ${OFFICE}, close to Jafrabad, and builds websites, apps and online stores for businesses in Jafrabad and nearby areas.`],
      ['How much does a website cost for a Jafrabad business?', 'A basic website starts at ₹6,999. Bigger websites, online stores and apps depend on your requirements, and we give a fixed quote first.'],
      ['Can you make my business appear on Google Maps and search?', 'We set up your website with local SEO — address, map, structured data and the right page titles — and guide you through your Google Business Profile so customers nearby can find you.'],
      ['Do you build mobile apps too?', 'Yes. We build Android and iOS apps with Flutter and React Native, for bookings, orders, delivery and more.'],
    ],
  },
  {
    slug: 'maujpur',
    name: 'Maujpur',
    alsoKnownAs: ['Maujpur Delhi', 'Maujpur-Babarpur'],
    district: 'North East Delhi',
    lead: 'Maujpur is close to our office in Welcome, so businesses in Maujpur can work with a web and app team that is just a short trip away.',
    context: 'Maujpur, next to Babarpur and linked by the Maujpur–Babarpur metro station, is a growing residential and commercial area with shops, clinics, schools, coaching centres and small workshops. These businesses compete for the same local customers — the ones who appear first on Google and look trustworthy online usually win.',
    focus: ['Websites for clinics, schools, coaching and local services', 'Online booking and enquiry forms', 'Local SEO for Maujpur and nearby areas', 'Social media pages and ads that bring footfall'],
    nearby: ['babarpur', 'jafrabad', 'seelampur', 'welcome-colony', 'durgapuri'],
    faqs: [
      ['Is there a web development company near Maujpur?', `Yes. NexaTech Innovation is based at ${OFFICE}, near Maujpur, and builds websites, mobile apps and custom software for Maujpur businesses.`],
      ['Can you build a website for my clinic, school or coaching centre in Maujpur?', 'Yes. We build websites with your services, timings, photos, location map and online appointment or admission enquiry forms.'],
      ['How long does a website take?', 'Most websites are ready in 2 to 15 days depending on complexity; a simple website can go live in a couple of days.'],
      ['What is the starting price?', 'A basic website starts at ₹6,999. The final cost depends on your requirements, and we share a clear quote before we start.'],
    ],
  },
  {
    slug: 'babarpur',
    name: 'Babarpur',
    alsoKnownAs: ['Babarpur Delhi'],
    district: 'North East Delhi',
    lead: 'Babarpur businesses can work with a team close by: our office in Welcome is a short trip away, and we are happy to meet at your shop or workplace.',
    context: 'Babarpur, alongside Maujpur, is full of local shops, traders, tutors, clinics and home-run businesses that serve the neighbourhood. Many of them have loyal customers but little presence online. A simple website, Google-ready business details and an active social media page make it easy for new customers in North East Delhi to discover and trust them.',
    focus: ['Affordable starter websites for small businesses', 'WhatsApp-first enquiry and order flows', 'Google search and Maps visibility', 'Instagram and Facebook content and ads'],
    nearby: ['maujpur', 'jafrabad', 'durgapuri', 'welcome-colony', 'seelampur'],
    faqs: [
      ['Can a small business in Babarpur afford a website?', 'Yes. A basic website starts at ₹6,999 and includes your services, photos, contact details, map and a WhatsApp button. We plan the scope around your budget.'],
      ['Do you work with businesses in Babarpur?', `Yes. We are based at ${OFFICE}, near Babarpur, and work with shops, tutors, clinics and service businesses across the area.`],
      ['Will my website work well on mobile phones?', 'Yes. Every website we build is responsive and fast on mobile, since most of your customers will visit from their phones.'],
      ['Can you manage my social media too?', 'Yes. We create posts and reels, manage your Instagram and Facebook pages and run local ads to bring in customers.'],
    ],
  },
  {
    slug: 'krishna-nagar',
    name: 'Krishna Nagar',
    alsoKnownAs: ['Krishna Nagar Delhi', 'Krishna Nagar East Delhi'],
    district: 'Shahdara',
    lead: 'Krishna Nagar is a short trip from our office in Welcome, so businesses here get a local web, app and marketing team they can meet in person.',
    context: 'Krishna Nagar is one of East Delhi’s busiest shopping and residential areas, with boutiques, jewellers, clinics, salons, restaurants and coaching centres, connected by the Krishna Nagar metro station on the Pink Line. Competition for local customers is high, so a polished website, good photos, reviews and strong local search presence make a real difference.',
    focus: ['Premium websites for boutiques, jewellers, salons and clinics', 'Online stores with product catalogues and payments', 'Booking and appointment systems', 'SEO and social media for Krishna Nagar and East Delhi'],
    nearby: ['jagatpuri', 'east-azad-nagar', 'kanti-nagar', 'shahdara', 'welcome-colony'],
    faqs: [
      ['Is there a website development company near Krishna Nagar?', `Yes. NexaTech Innovation works from ${OFFICE}, a short trip from Krishna Nagar, and builds websites, online stores and apps for Krishna Nagar businesses.`],
      ['Can you build an online store for my boutique or jewellery shop in Krishna Nagar?', 'Yes. We build online stores with product photos, variants, prices, UPI and card payments, and order management, on Shopify, WordPress or a custom platform.'],
      ['How much does a website cost for a Krishna Nagar business?', 'A basic website starts at ₹6,999. Online stores and custom features depend on your requirements, and we give a fixed quote before starting.'],
      ['Do you offer SEO for Krishna Nagar businesses?', 'Yes. Our SEO covers local keywords, on-page optimisation, Google-ready business details and monthly reports, so nearby customers find you first.'],
    ],
  },
  {
    slug: 'jagatpuri',
    name: 'Jagatpuri',
    alsoKnownAs: ['Jagat Puri', 'Jagatpuri Delhi'],
    district: 'Shahdara',
    lead: 'Jagatpuri (Jagat Puri) is close to our office in Welcome, so local businesses can work with a team that is easy to reach and meet.',
    context: 'Jagatpuri, next to Krishna Nagar, is a lively residential and market area with shops, beauty and wellness businesses, clinics, tutors and home-based entrepreneurs. Many of these businesses grow through referrals; a professional website and a strong Google and Instagram presence help them win customers from across East Delhi too.',
    focus: ['Websites for salons, wellness, clinics and tutors', 'Online booking and service pages with prices', 'Local SEO for Jagatpuri and Krishna Nagar', 'Instagram content and reels'],
    nearby: ['krishna-nagar', 'east-azad-nagar', 'kanti-nagar', 'shahdara', 'durgapuri'],
    faqs: [
      ['Do you build websites for businesses in Jagatpuri?', `Yes. NexaTech Innovation is based at ${OFFICE}, near Jagatpuri, and builds websites, booking systems and apps for local businesses.`],
      ['Can you add online booking to my salon or clinic website?', 'Yes. We can add appointment requests, service lists with prices, WhatsApp booking buttons or a full booking system, depending on your needs.'],
      ['What does it cost to get started?', 'A basic website starts at ₹6,999 and most websites are ready in 2 to 15 days, depending on complexity.'],
      ['Can you help my business get more reviews and visibility on Google?', 'Yes. We set up local SEO on your website and guide you on Google Business Profile and collecting reviews, which matter a lot for local searches.'],
    ],
  },
  {
    slug: 'east-azad-nagar',
    name: 'East Azad Nagar',
    // shorter title: the default pattern runs past ~60 characters for this name
    title: 'Web & App Development in East Azad Nagar, Delhi | NexaTech',
    alsoKnownAs: ['East Azad Nagar Delhi', 'Azad Nagar'],
    district: 'Shahdara',
    lead: 'East Azad Nagar is a short trip from our office in Welcome, so businesses here can plan their website or app with us in person.',
    context: 'East Azad Nagar, near Krishna Nagar and linked by the East Azad Nagar metro station on the Pink Line, is a residential and business area with shops, offices, clinics, educational institutes and professional services. These businesses need a website that explains their services clearly, ranks for local searches and turns visitors into calls and enquiries.',
    focus: ['Websites for professionals, offices and institutes', 'Lead-generation pages with enquiry forms', 'Custom software and dashboards for growing teams', 'SEO and content marketing'],
    nearby: ['krishna-nagar', 'jagatpuri', 'kanti-nagar', 'shahdara', 'welcome-colony'],
    faqs: [
      ['Is there a web and app development company near East Azad Nagar?', `Yes. NexaTech Innovation works from ${OFFICE}, near East Azad Nagar, and builds websites, mobile apps and custom software for local businesses.`],
      ['Can you build a website that brings me enquiries?', 'Yes. We design pages around your services with clear calls to action, enquiry forms, WhatsApp and call buttons, and set up SEO so the right people find them.'],
      ['Do you build custom software for offices?', 'Yes. We build CRM, billing, inventory, booking and dashboard software around how your team works.'],
      ['What is the starting price for a website?', 'A basic website starts at ₹6,999; the final price depends on your requirements, and we share a fixed quote first.'],
    ],
  },
  {
    slug: 'kanti-nagar',
    name: 'Kanti Nagar',
    alsoKnownAs: ['Kanti Nagar Delhi'],
    district: 'Shahdara',
    lead: 'Kanti Nagar is close to our office in Welcome, so Kanti Nagar businesses get a local team for websites, apps and digital marketing.',
    context: 'Kanti Nagar is a residential and commercial neighbourhood in the Shahdara area with shops, traders, small factories, clinics and tutors. For businesses like these, a website is no longer a luxury: it is where customers check prices, location and timings before they call. We keep it simple, fast and affordable.',
    focus: ['Starter business websites with services, photos and map', 'Online stores and catalogues', 'Google search visibility for Kanti Nagar', 'Social media pages and local ads'],
    nearby: ['krishna-nagar', 'shahdara', 'jagatpuri', 'east-azad-nagar', 'welcome-colony'],
    faqs: [
      ['Do you make websites for businesses in Kanti Nagar?', `Yes. NexaTech Innovation is based at ${OFFICE}, near Kanti Nagar, and builds websites, online stores and apps for local businesses.`],
      ['How much does a website cost in Kanti Nagar?', 'A basic website starts at ₹6,999. Larger websites and online stores are quoted on your requirements.'],
      ['How long will it take?', 'Most websites are ready in 2 to 15 days, depending on complexity and how quickly your content and photos are ready.'],
      ['Will you maintain my website after launch?', 'Yes. We offer maintenance and support covering updates, backups, security checks and small changes.'],
    ],
  },
  {
    slug: 'durgapuri',
    name: 'Durgapuri',
    alsoKnownAs: ['Durga Puri', 'Durgapuri Delhi'],
    district: 'Shahdara',
    lead: 'Durgapuri (Durga Puri) is a short trip from our office in Welcome, so businesses here can work with a nearby team for their website, app or marketing.',
    context: 'Durgapuri is a busy residential area of the Shahdara region with neighbourhood markets, shops, tutors, clinics and home-run businesses. Most local customers search on their phone before visiting, so a clear, mobile-friendly website with WhatsApp contact and Google-ready details helps these businesses get found.',
    focus: ['Mobile-friendly starter websites', 'WhatsApp and call-first contact', 'Local SEO for Durgapuri and Shahdara', 'Instagram and Facebook pages'],
    nearby: ['shahdara', 'babarpur', 'maujpur', 'jagatpuri', 'welcome-colony'],
    faqs: [
      ['Is there a website maker near Durgapuri?', `Yes. NexaTech Innovation works from ${OFFICE}, near Durgapuri, and builds websites, apps and online stores for businesses in the area.`],
      ['Can I get a simple website for my small business in Durgapuri?', 'Yes. A basic website starts at ₹6,999 with your services, photos, timings, map and a WhatsApp button, and can go live in a few days.'],
      ['Do you help with Google visibility?', 'Yes. Every website includes basic SEO, and we offer local SEO services so nearby customers find you on Google.'],
      ['Can you also build a mobile app?', 'Yes. We build Android and iOS apps with Flutter and React Native; the cost depends on the features you need.'],
    ],
  },
  {
    slug: 'shastri-park',
    name: 'Shastri Park',
    alsoKnownAs: ['Shastri Park Delhi'],
    district: 'North East Delhi',
    lead: 'Shastri Park is close to our office in Welcome, so businesses here can work with a nearby web, app and marketing team.',
    context: 'Shastri Park, linked by the Shastri Park metro station on the Red Line and close to the garment markets of Gandhi Nagar, is home to traders, wholesalers, workshops and service businesses. Buyers increasingly discover suppliers online; a professional catalogue website, an online store and an active social media presence help Shastri Park businesses reach customers far beyond the neighbourhood.',
    focus: ['Catalogue and wholesale websites for traders', 'Online stores with payments', 'B2B enquiry and quotation forms', 'Social media and ads for wider reach'],
    nearby: ['seelampur', 'welcome-colony', 'jafrabad', 'shahdara', 'maujpur'],
    faqs: [
      ['Is there a web development company near Shastri Park?', `Yes. NexaTech Innovation is based at ${OFFICE}, near Shastri Park, and builds websites, online stores and apps for traders and businesses in the area.`],
      ['Can you build a catalogue website for my wholesale business?', 'Yes. We build catalogues with categories, product photos, prices or "ask for price" buttons, and WhatsApp or form enquiries for bulk orders.'],
      ['How much does it cost?', 'A basic website starts at ₹6,999. Catalogues and online stores depend on the number of products and features, and we give a fixed quote first.'],
      ['Do you run ads to get more buyers?', 'Yes. We plan and run Instagram, Facebook and Google ad campaigns with targeting and regular reports.'],
    ],
  },
];

export const areaPath = (slug) => `/website-development-${slug}`;
export const areaBySlug = Object.fromEntries(areas.map((a) => [a.slug, a]));
export const areaNames = areas.map((a) => a.name);
