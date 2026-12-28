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
  '/': [
    {
      q: 'What is NexaTech Innovation?',
      answer: 'NexaTech Innovation is a web, app and software development company based in Shahdara, Delhi, that designs and builds websites, mobile apps and custom software and helps businesses grow with UI/UX design, SEO and digital marketing.',
      links: [['About us', '/about'], ['Contact', '/contact']],
    },
    {
      q: 'What services does NexaTech Innovation provide?',
      answer: 'NexaTech Innovation provides web development, web design, mobile app development, custom software development, UI/UX design, SEO, social media marketing, content marketing and digital marketing — one team from the first design to launch and growth.',
      links: [['Web development', '/webdevelopment'], ['App development', '/appdevelopment'], ['Software development', '/softwaredevelopment'], ['SEO', '/seo'], ['Digital marketing', '/digitalmarketing']],
    },
    {
      q: 'Does NexaTech Innovation build both websites and mobile apps?',
      answer: 'Yes, NexaTech Innovation builds business websites, online stores and web applications as well as Android and iOS apps, so a business can get its website, app and admin panel from one team.',
      links: [['Web development', '/webdevelopment'], ['App development', '/appdevelopment']],
    },
    {
      q: 'Which technologies does NexaTech Innovation work with?',
      answer: 'NexaTech Innovation works with React, Next.js and Node.js for custom web applications, Laravel, WordPress and Shopify for websites and online stores, and Flutter and React Native for Android and iOS apps, choosing the stack that fits each project.',
      table: {
        columns: ['Project type', 'Technologies'],
        rows: [
          ['Custom web apps and platforms', 'React, Next.js, Node.js, Laravel'],
          ['Business websites and blogs', 'WordPress, React / Next.js'],
          ['Online stores', 'Shopify, WordPress (WooCommerce), custom'],
          ['Mobile apps', 'Flutter, React Native'],
          ['Design', 'Figma'],
        ],
      },
    },
    {
      q: 'Which industries does NexaTech Innovation work with?',
      answer: 'NexaTech Innovation has built projects for travel, healthcare, real estate, education, AI and SaaS, and communication apps, and works with shops, service businesses and startups of every kind.',
      points: ['Travel: Xclusive Oman, Holidays Seychelles, Reconnct', 'Healthcare: Devshay Healthcare', 'Real estate: Shri Yamuna Infra', 'Education: MCTI Computer Institute', 'AI and SaaS: CypherMind AI', 'Calling and chat apps: CallingKaro, TalkLink'],
    },
    {
      q: 'Does NexaTech Innovation provide services in Delhi?',
      answer: 'Yes, NexaTech Innovation is based at R-11 Welcome, Shahdara, and meets clients in person across East and North East Delhi — including Shahdara, Seelampur, Krishna Nagar, Jafrabad and Shastri Park — while working remotely with clients across India and abroad.',
      links: [['Areas we serve', '/areas'], ['Shahdara', '/website-development-shahdara'], ['Seelampur', '/website-development-seelampur'], ['Krishna Nagar', '/website-development-krishna-nagar']],
    },
    {
      q: 'How can I contact NexaTech Innovation?',
      answer: 'You can call or WhatsApp NexaTech Innovation on +91 95407 92427, email info@nexatechinnovation.in, use the contact form, or visit the office at R-11 Welcome, Shahdara, Delhi, Monday to Saturday from 10 AM to 7 PM.',
      links: [['Contact page', '/contact']],
    },
    {
      q: 'Can businesses request custom development from NexaTech Innovation?',
      answer: 'Yes, NexaTech Innovation builds custom websites, apps and software around your requirements — you share what you need, we suggest the right approach, and you get a fixed quote and timeline before work starts.',
      links: [['Software development', '/softwaredevelopment'], ['Start a project', '/contact']],
    },
  ],

  '/webdevelopment': [
    {
      q: 'What is web development and who needs it?',
      answer: 'Web development is building the websites and web applications your customers and team use online; any business that wants to be found on Google, take enquiries or orders online, or run work through a web portal needs it.',
      points: ['Shops and service businesses that need enquiries', 'Brands selling products online', 'Schools, clinics and institutes taking bookings or admissions', 'Startups launching a product or SaaS platform'],
    },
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
    {
      q: 'Which integrations can you add to a website?',
      answer: 'We connect your website to the tools you already use, so enquiries, payments and data flow without manual work.',
      points: ['Payment gateways for UPI, cards and net banking', 'WhatsApp chat and click-to-call', 'Google Maps, Analytics and Search Console', 'CRM, email and newsletter tools', 'Booking, shipping and inventory systems through their APIs'],
      links: [['Software development', '/softwaredevelopment']],
    },
  ],

  '/webdesign': [
    {
      q: 'What is web design and why does it matter?',
      answer: 'Web design decides how your website looks and how easily visitors find what they need; good design builds trust in the first few seconds and turns visitors into enquiries, while poor design loses them to competitors.',
    },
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
    {
      q: 'What is your web design process?',
      answer: 'We design in clear steps so you see and approve the direction before anything is built.',
      points: ['Understand your business, customers and competitors', 'Plan the pages and content structure', 'Design the home page and key screens for mobile and desktop', 'Refine with your feedback', 'Hand over for development, or build it ourselves'],
      links: [['UI/UX design', '/uiuxdesign'], ['Web development', '/webdevelopment']],
    },
  ],

  '/appdevelopment': [
    {
      q: 'Who needs a mobile app?',
      answer: 'A mobile app makes sense when customers use your service again and again — ordering, booking, tracking, learning or chatting — or when your team needs a tool in the field; for one-time information, a fast website is usually enough.',
    },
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
    {
      q: 'What is your app development process?',
      answer: 'We build apps in stages so you can launch a focused first version quickly and improve it with real user feedback.',
      points: ['Define the users, goals and must-have features', 'Design the screens and a clickable prototype', 'Build the app, admin panel and APIs', 'Test on real Android and iOS devices', 'Publish and support after launch'],
      links: [['UI/UX design', '/uiuxdesign']],
    },
  ],

  '/softwaredevelopment': [
    {
      q: 'What is custom software development?',
      answer: 'Custom software development is building a system made for how your business works — such as a CRM, billing, booking or inventory tool — instead of adjusting your process to fit ready-made software.',
    },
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
    {
      q: 'Which systems can custom software connect to?',
      answer: 'Custom software can connect to almost any system that offers an API or data export, so your tools share data instead of being updated by hand.',
      points: ['Payment gateways and accounting tools', 'WhatsApp, SMS and email services', 'Existing CRMs, ERPs and spreadsheets', 'Websites, mobile apps and e-commerce platforms', 'AI models for assistants and automation'],
    },
  ],

  '/uiuxdesign': [
    {
      q: 'Who needs UI/UX design?',
      answer: 'Anyone building an app, SaaS product, dashboard or website that people must use easily needs UI/UX design, because confusing screens lose users and customers no matter how good the code is.',
    },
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
    {
      q: 'What is your UI/UX design process?',
      answer: 'We move from understanding users to a tested design, so problems are fixed on screen before they cost development time.',
      points: ['Research users and goals', 'Map user flows', 'Wireframe the key screens', 'Build a clickable prototype and test it', 'Create final UI and a design system for developers'],
      links: [['App development', '/appdevelopment']],
    },
  ],

  '/seo': [
    {
      q: 'What is SEO and who needs it?',
      answer: 'SEO (search engine optimisation) is improving your website so it appears higher on Google and Bing for the searches your customers make; every business that wants steady enquiries without paying for each click needs it.',
    },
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
    {
      q: 'What does an SEO audit include?',
      answer: 'An SEO audit finds what stops your website from ranking and lists the fixes in order of impact.',
      points: ['Technical checks: speed, mobile, indexing, broken links, redirects', 'On-page checks: titles, descriptions, headings, content', 'Structured data and local business details', 'Keyword and competitor review', 'A prioritised action plan'],
      links: [['Web development', '/webdevelopment']],
    },
  ],

  '/socialmediamarketing': [
    {
      q: 'What is social media marketing and how does it help a business?',
      answer: 'Social media marketing is using platforms like Instagram, Facebook and LinkedIn to build trust, reach new customers and bring enquiries, through regular content and targeted ads.',
    },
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
    {
      q: 'How often should a business post on social media?',
      answer: 'Consistency matters more than volume: posting a few times every week, every week, works better than daily posting for a month and then stopping, and we plan a calendar your business can keep up.',
    },
  ],

  '/contentmarketing': [
    {
      q: 'What is content marketing?',
      answer: 'Content marketing is creating useful articles, videos and posts that answer your customers’ questions, so they find you on Google, social media and AI assistants and trust you before they get in touch.',
    },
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
    {
      q: 'What does a content marketing plan include?',
      answer: 'A content marketing plan turns your customers’ questions into a publishing schedule tied to your business goals.',
      points: ['Customer questions and keyword research', 'Topics mapped to your services', 'A monthly content calendar', 'Writing, design and video scripts', 'Publishing, sharing and performance reports'],
      links: [['SEO', '/seo'], ['Social media marketing', '/socialmediamarketing']],
    },
  ],

  '/digitalmarketing': [
    {
      q: 'What is digital marketing?',
      answer: 'Digital marketing is promoting your business online — through search engines, social media, content, email and paid ads — to reach the right people and turn them into customers.',
      links: [['SEO', '/seo'], ['Social media marketing', '/socialmediamarketing'], ['Content marketing', '/contentmarketing']],
    },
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
    {
      q: 'What does a digital marketing plan include?',
      answer: 'A digital marketing plan sets clear goals and decides which channels, budget and content will reach them.',
      points: ['Goals and target customers', 'Channel mix: SEO, social media, ads, content', 'Monthly budget and timeline', 'Tracking for calls, WhatsApp and form enquiries', 'Monthly reports and improvements'],
    },
  ],
};
