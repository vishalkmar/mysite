/*
 * "Quick answers" for each service page (AEO — answer engine optimisation).
 * Rendered by src/serviceKit/AnswerSection.jsx, added to the page's FAQPage schema
 * (src/seo/head.js) and listed in llms.txt, so Google, AI Overviews, ChatGPT, Perplexity
 * and voice assistants can quote them.
 *
 * Writing rules:
 *  - the heading is the question people actually ask;
 *  - the first sentence of `answer` answers it on its own (that is the line AI tools quote);
 *  - `table` for comparisons, `points` for short lists;
 *  - only facts that are true: website prices start at ₹6,999 and most websites take
 *    2–15 days; everything else is quoted per project.
 */

export const answersByPath = {
  '/webdevelopment': [
    {
      q: 'Which do I need: a website, a web app or a PWA?',
      answer: 'Choose a website if you mainly need to tell people about your business and get enquiries; choose a web app if customers or staff need to log in and get work done; choose a PWA if you want a web app that can be installed on phones and work with a weak connection.',
      table: {
        columns: ['', 'Website', 'Web app', 'PWA (progressive web app)'],
        rows: [
          ['Main job', 'Show services, build trust, bring enquiries', 'Let users log in and complete tasks', 'A web app that feels like a phone app'],
          ['Logins and user data', 'Usually not needed', 'Yes', 'Yes'],
          ['Install on phone home screen', 'No', 'No', 'Yes, from the browser'],
          ['Works with weak internet', 'No', 'Limited', 'Selected features, depending on the browser'],
          ['Good for', 'Shops, clinics, schools, service businesses', 'Portals, dashboards, booking and SaaS platforms', 'Ordering, booking and field-team tools'],
        ],
      },
    },
    {
      q: 'WordPress, Shopify or a custom website: which is right for my business?',
      answer: 'WordPress is best for content and business websites you want to update yourself, Shopify is best for selling products online quickly, and a custom website is best when you need unique features, high performance or deep integrations.',
      table: {
        columns: ['', 'WordPress', 'Shopify', 'Custom (React / Next.js / Node.js)'],
        rows: [
          ['Best for', 'Business websites, blogs, content-heavy sites', 'Online stores', 'Unique products, portals, high-traffic sites'],
          ['Time to launch', 'Fast', 'Fast', 'Longer, planned per project'],
          ['Flexibility', 'High, with plugins', 'Medium, within Shopify’s rules', 'Unlimited'],
          ['Ongoing costs', 'Hosting, domain, some paid plugins', 'Monthly Shopify plan and app fees', 'Hosting and domain'],
          ['Who updates content', 'You, from the WordPress dashboard', 'You, from the Shopify admin', 'You, from an admin panel we build'],
        ],
      },
    },
    {
      q: 'How much does a website cost and how long does it take?',
      answer: 'A basic business website starts at ₹6,999 and most websites are ready in 2 to 15 days; online stores and web apps are quoted on their features, with a fixed price and timeline agreed before we start.',
      table: {
        columns: ['Project', 'Price', 'Typical time'],
        rows: [
          ['Basic business website (services, photos, map, WhatsApp button)', 'From ₹6,999', 'A couple of days'],
          ['Larger business website with more pages and features', 'Quoted on requirements', 'Up to about 15 days'],
          ['Online store', 'Quoted on products and features', 'Agreed in the proposal'],
          ['Web app, portal or SaaS platform', 'Quoted on requirements', 'Agreed in the proposal'],
        ],
      },
    },
    {
      q: 'Will my new website show up on Google?',
      answer: 'Yes, every website we build is set up to be found: fast pages, a unique title and description for each page, structured data, a sitemap and Search Console setup; ranking higher for competitive searches then comes from SEO and good content over time.',
    },
  ],

  '/webdesign': [
    {
      q: 'Custom design or a template: which should I choose?',
      answer: 'Choose a template when you need a good-looking site quickly on a small budget, and a custom design when your brand needs to stand out or your pages need layouts a template cannot do well.',
      table: {
        columns: ['', 'Template-based design', 'Custom design'],
        rows: [
          ['Budget', 'Lower', 'Higher'],
          ['Speed', 'Faster', 'Takes longer to design'],
          ['Uniqueness', 'Others may use a similar look', 'Made only for your brand'],
          ['Best for', 'Starter websites, small businesses', 'Brands, startups, product and marketing sites'],
        ],
      },
    },
    {
      q: 'What does a website redesign include?',
      answer: 'A redesign keeps what already works, then improves how your site looks, how easy it is to use on phones and how well it turns visitors into enquiries.',
      points: ['Review of your current site and what customers struggle with', 'New page structure and navigation', 'Fresh visual design that matches your brand', 'Mobile-first layouts for phones and tablets', 'Faster pages and clearer calls to action'],
    },
    {
      q: 'What makes a website design bring in customers?',
      answer: 'A website brings in customers when visitors understand within seconds what you offer, trust you, and can contact you in one tap.',
      points: ['A clear headline that says what you do and where', 'Real photos of your work, team or shop', 'Prices or "starting from" figures where possible', 'Reviews and client logos', 'WhatsApp, call and enquiry buttons on every page'],
    },
  ],

  '/appdevelopment': [
    {
      q: 'Flutter or React Native: which is better for my app?',
      answer: 'Both build Android and iOS apps from one codebase with near-native performance; Flutter is a great choice for custom, highly branded interfaces, while React Native suits teams already using JavaScript or React and apps that share code with a website.',
      table: {
        columns: ['', 'Flutter', 'React Native'],
        rows: [
          ['Language', 'Dart', 'JavaScript / TypeScript'],
          ['How the UI is drawn', 'Its own rendering engine — looks the same everywhere', 'Uses the phone’s native components'],
          ['Great for', 'Custom, animated, brand-heavy designs', 'Apps that share logic with a React website'],
          ['Platforms from one codebase', 'Android, iOS, web, desktop', 'Android, iOS (web with extra setup)'],
        ],
      },
    },
    {
      q: 'Native app, cross-platform app or PWA: what should I build?',
      answer: 'For most businesses a cross-platform app is the best balance of cost and quality; native apps make sense for very heavy, device-specific features, and a PWA is the quickest, lowest-cost way to get an installable app.',
      table: {
        columns: ['', 'Native (Kotlin / Swift)', 'Cross-platform (Flutter / React Native)', 'PWA'],
        rows: [
          ['Codebases', 'Separate for Android and iOS', 'One for both', 'One web app'],
          ['Cost', 'Highest', 'Medium', 'Lowest'],
          ['App Store / Play Store', 'Yes', 'Yes', 'No — installed from the browser'],
          ['Best for', 'Heavy device features, games', 'Most business and consumer apps', 'Simple tools, ordering, booking'],
        ],
      },
    },
    {
      q: 'How much does a mobile app cost?',
      answer: 'The cost of a mobile app depends on the number of screens, the features (logins, payments, maps, chat, notifications), the admin panel and the platforms; we share a fixed quote after a short discussion and often start with a focused first version.',
    },
  ],

  '/softwaredevelopment': [
    {
      q: 'Custom software or ready-made software: which is better?',
      answer: 'Use ready-made software when it already fits how you work, and build custom software when your process, rules or integrations are specific enough that off-the-shelf tools slow your team down.',
      table: {
        columns: ['', 'Ready-made software (SaaS)', 'Custom software'],
        rows: [
          ['Fit to your process', 'You adapt to the tool', 'Built around your process'],
          ['Cost over time', 'Monthly fee per user', 'Build cost, then hosting and support'],
          ['Integrations', 'Limited to what the vendor offers', 'Connects to the systems you use'],
          ['Ownership', 'Vendor owns it', 'Agreed in the project contract'],
        ],
      },
    },
    {
      q: 'What kind of custom software can you build?',
      answer: 'We build software that replaces spreadsheets and manual work with one reliable system.',
      points: ['CRM and lead management', 'ERP, inventory and billing', 'Booking and scheduling engines', 'SaaS platforms with subscriptions', 'Dashboards and reports', 'Workflow automation and AI assistants'],
    },
    {
      q: 'How long does custom software take to build?',
      answer: 'The timeline depends on the scope, so we plan it in phases: a short discovery, then a focused first release you can use, then improvements based on real feedback.',
    },
  ],

  '/uiuxdesign': [
    {
      q: 'What is the difference between UI and UX design?',
      answer: 'UX design decides how a product works and feels to use, while UI design decides how it looks; good products need both.',
      table: {
        columns: ['', 'UX design', 'UI design'],
        rows: [
          ['Focus', 'Journeys, structure, ease of use', 'Visual look: colours, type, components'],
          ['Typical outputs', 'Research, user flows, wireframes, prototypes', 'High-fidelity screens, design system'],
          ['Question it answers', 'Can people do what they came to do?', 'Does it look clear, consistent and on-brand?'],
        ],
      },
    },
    {
      q: 'What do I get from a UI/UX design project?',
      answer: 'You get a tested, ready-to-build design that developers can implement without guesswork.',
      points: ['User flows and wireframes', 'Clickable prototype in Figma', 'Final screens for mobile and desktop', 'A design system of reusable components', 'Developer handoff with specs'],
    },
    {
      q: 'Do I need UX design for a small project?',
      answer: 'Yes, even a small website or app benefits from a little UX work, because a clear structure decides whether visitors find what they need and contact you; for small projects it is usually a quick, focused step.',
    },
  ],

  '/seo': [
    {
      q: 'SEO or Google Ads: which is better for my business?',
      answer: 'Google Ads bring visitors from the first day but stop when you stop paying, while SEO takes a few months but keeps bringing free traffic; most businesses do best with ads for quick leads and SEO for long-term growth.',
      table: {
        columns: ['', 'SEO', 'Google Ads'],
        rows: [
          ['When results start', 'Usually 3–6 months', 'From the first day'],
          ['Cost per visitor', 'Free clicks once you rank', 'You pay for every click'],
          ['When you stop', 'Rankings mostly stay', 'Traffic stops immediately'],
          ['Best for', 'Steady, long-term leads', 'Quick leads, offers, launches'],
        ],
      },
    },
    {
      q: 'How long does SEO take to work?',
      answer: 'SEO usually takes 3 to 6 months to show strong ranking improvements, depending on your competition, your website and how much helpful content you publish.',
    },
    {
      q: 'What is local SEO and do I need it?',
      answer: 'Local SEO helps you appear when people nearby search for your service, such as "website designer near me" or a service plus your area, and it matters for any business that serves customers in a specific city or neighbourhood.',
      points: ['Pages for the areas you serve', 'A complete Google Business Profile', 'Same name, address and phone everywhere online', 'Customer reviews', 'Local structured data on your website'],
    },
    {
      q: 'Can you get my business mentioned in AI answers like ChatGPT and Google AI Overviews?',
      answer: 'We set your website up so AI assistants can understand and quote it — clear question-and-answer content, structured data, an llms.txt summary and consistent profiles — although no one can guarantee what an AI tool will mention.',
    },
  ],

  '/socialmediamarketing': [
    {
      q: 'Instagram, Facebook or LinkedIn: which platform is right for my business?',
      answer: 'Instagram works best for visual and local consumer businesses, Facebook for reaching a wide local audience and running ads, and LinkedIn for B2B services and hiring.',
      table: {
        columns: ['', 'Instagram', 'Facebook', 'LinkedIn'],
        rows: [
          ['Best for', 'Fashion, food, salons, products, local brands', 'Local services, events, community', 'B2B, professional services, hiring'],
          ['Content that works', 'Reels, photos, stories', 'Posts, groups, videos', 'Insights, case studies, company news'],
          ['Ads', 'Strong for visual products', 'Strong for local reach', 'Strong for B2B targeting'],
        ],
      },
    },
    {
      q: 'Organic posting or paid ads on social media?',
      answer: 'Organic posting builds trust and a loyal audience over time, while paid ads reach new people quickly; the best results come from regular posting supported by small, well-targeted ads.',
      table: {
        columns: ['', 'Organic posts', 'Paid ads'],
        rows: [
          ['Cost', 'Your time or our content fee', 'Ad budget plus management'],
          ['Speed', 'Slow, builds over months', 'Fast, from day one'],
          ['Reach', 'Mainly your followers', 'Anyone you target by area and interest'],
        ],
      },
    },
  ],

  '/contentmarketing': [
    {
      q: 'Blog posts, videos or social posts: what content should I create first?',
      answer: 'Start with the content that answers your customers’ most common questions on your website — service pages and helpful articles — then reuse it as short videos and social posts.',
      table: {
        columns: ['', 'Website articles', 'Short videos / reels', 'Social posts'],
        rows: [
          ['Main benefit', 'Brings Google and AI search traffic', 'Builds trust and reach fast', 'Keeps your audience engaged'],
          ['Lifespan', 'Years', 'Days to weeks', 'Days'],
          ['Best use', 'Answer buying questions in depth', 'Show your work and people', 'Updates, offers, tips'],
        ],
      },
    },
    {
      q: 'How does content marketing help SEO and AI search?',
      answer: 'Search engines and AI assistants recommend pages that answer questions clearly, so regular, helpful content that matches what your customers ask is what earns rankings and mentions.',
    },
  ],

  '/digitalmarketing': [
    {
      q: 'SEO, social media or paid ads: where should a small business start?',
      answer: 'Start with a solid website and local SEO so people who search can find you, add social media to build trust, and use paid ads when you need leads quickly or have an offer to promote.',
      table: {
        columns: ['Channel', 'Best for', 'Speed', 'Lasting effect'],
        rows: [
          ['SEO', 'Being found when people search', 'Months', 'High'],
          ['Social media', 'Trust, brand and community', 'Weeks', 'Medium'],
          ['Paid ads (Google, Meta)', 'Quick leads and offers', 'Days', 'Stops when ads stop'],
        ],
      },
    },
    {
      q: 'How do you measure digital marketing results?',
      answer: 'We measure what matters to your business — calls, WhatsApp messages, form enquiries and sales — alongside traffic, rankings and ad costs, and share it in a monthly report.',
    },
  ],
};
