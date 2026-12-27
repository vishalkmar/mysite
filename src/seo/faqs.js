// FAQ questions and answers, shared by the FAQs page (src/pages/faqs.jsx), its FAQPage
// structured data (src/seo/head.js) and llms.txt (scripts/build-route-pages.mjs), so
// search engines and AI assistants read exactly what visitors see. Edit the questions here.
//
// Writing rule: the first sentence answers the question on its own (AI answers quote it),
// and only state facts that are true (prices, timelines, services).
export const faqCategories = [
  {
    id: 1,
    title: "About NexaTech",
    questions: [
      {
        id: 1,
        question: "What does NexaTech Innovation do?",
        answer: "NexaTech Innovation is a web, app and software development company in Delhi, India. We design and build websites, mobile apps and custom software, and help businesses grow with UI/UX design, SEO and digital marketing."
      },
      {
        id: 2,
        question: "Where are you located? Do you work with clients outside Delhi?",
        answer: "We are based in Shahdara, North East Delhi, and work with clients across India and abroad, including businesses in Oman and Seychelles. Most projects run remotely over calls, WhatsApp and email."
      },
      {
        id: 5,
        question: "Which areas in Delhi do you serve in person?",
        answer: "From our office at R-11 Welcome, Shahdara, we meet clients in person across East and North East Delhi: Shahdara, Seelampur, Welcome Colony, Jafrabad, Maujpur, Babarpur, Krishna Nagar, Jagatpuri, East Azad Nagar, Kanti Nagar, Durgapuri and Shastri Park. Everywhere else, we work remotely."
      },
      {
        id: 3,
        question: "Do you work with small businesses and startups?",
        answer: "Yes. Most of our clients are startups and growing businesses, and we plan the scope around your budget, starting with what you need first."
      },
      {
        id: 4,
        question: "How do I start a project with you?",
        answer: "Call or WhatsApp +91 95407 92427, email info@nexatechinnovation.in, or use the contact form on our website. We discuss your goals, share a quote and timeline, and start once you approve it."
      }
    ]
  },
  {
    id: 2,
    title: "Cost & Timeline",
    questions: [
      {
        id: 1,
        question: "How much does a website cost?",
        answer: "A basic website starts at ₹6,999. The final price depends on your requirements, such as the number of pages, features, online payments or a custom design, and we share a clear quote after understanding your project."
      },
      {
        id: 2,
        question: "How long does it take to build a website?",
        answer: "Most websites are ready in 2 to 15 days, depending on complexity. A simple business website can go live in a couple of days, while websites with more pages and features take longer."
      },
      {
        id: 3,
        question: "How much does a mobile app or custom software cost?",
        answer: "The cost of an app or custom software depends on its requirements: screens, features, integrations and platforms. We share a fixed quote and timeline after a short discussion about what you need."
      },
      {
        id: 4,
        question: "Why does the price depend on the project?",
        answer: "Every project needs different work: a five-page business website is very different from an online store or a booking platform. Quoting per project means you pay only for what your business actually needs."
      }
    ]
  },
  {
    id: 3,
    title: "Web Development",
    questions: [
      {
        id: 1,
        question: "Which technologies do you use for websites?",
        answer: "We use React, Next.js, Node.js, Laravel, WordPress and Shopify, chosen to fit the project: WordPress or Shopify for content sites and online stores, React, Next.js and Node.js for custom web applications."
      },
      {
        id: 2,
        question: "Will my website work on mobile and be ready for Google?",
        answer: "Yes. Every website we build is responsive, fast-loading and set up for search engines with page titles, descriptions, a sitemap and structured data."
      },
      {
        id: 3,
        question: "Can you build an online store?",
        answer: "Yes. We build e-commerce websites with product catalogues, online payments and order management, on Shopify, WordPress or a custom platform."
      }
    ]
  },
  {
    id: 4,
    title: "App Development",
    questions: [
      {
        id: 1,
        question: "Do you build Android and iOS apps?",
        answer: "Yes. We build Android and iOS apps with Flutter and React Native, so one codebase runs on both platforms, as well as progressive web apps."
      },
      {
        id: 2,
        question: "What kinds of apps do you build?",
        answer: "We build business, booking, e-commerce, fitness, social and AI assistant apps, from the first design to launch."
      }
    ]
  },
  {
    id: 5,
    title: "Software & AI",
    questions: [
      {
        id: 1,
        question: "Do you build custom software?",
        answer: "Yes. We build software around how your business works: CRM, ERP, booking engines, SaaS platforms, dashboards and workflow automation."
      },
      {
        id: 2,
        question: "Can you add AI features to my website or app?",
        answer: "Yes. We build AI assistants, chatbots and automation into websites, apps and internal tools."
      }
    ]
  },
  {
    id: 6,
    title: "SEO & Digital Marketing",
    questions: [
      {
        id: 1,
        question: "What does your SEO service include?",
        answer: "Our SEO service includes technical audits, keyword research, on-page optimisation, local SEO, content and monthly reports."
      },
      {
        id: 2,
        question: "How long does SEO take to show results?",
        answer: "SEO usually takes 3 to 6 months to show strong ranking improvements, depending on competition and how established your website is. Paid ads can bring visitors from the first day."
      },
      {
        id: 3,
        question: "Do you run Instagram and Facebook ads?",
        answer: "Yes. We plan and manage social media content and Instagram and Facebook ad campaigns, with creatives, targeting and regular reporting."
      }
    ]
  },
  {
    id: 7,
    title: "Support & Hosting",
    questions: [
      {
        id: 1,
        question: "Do you provide website maintenance and support?",
        answer: "Yes. We offer maintenance and support plans covering updates, backups, security checks, bug fixes and small changes."
      },
      {
        id: 2,
        question: "Do you provide hosting and domain setup?",
        answer: "Yes. We set up hosting, domain and SSL, and can migrate your existing website to a new host."
      },
      {
        id: 3,
        question: "How do you keep websites secure?",
        answer: "We use SSL, regular updates and security patches, secure hosting and backups."
      }
    ]
  }
];
