// Questions and answers shown in the FAQ section of each page, as [question, answer] pairs.
// The pages render them, and src/seo/head.js adds them to that page's structured data
// (FAQPage) so Google, Bing and AI assistants read exactly what visitors see.
// The web/design/software pages keep theirs in src/serviceKit/productContent.js.
// Edit the questions here.
import { productPages } from '../serviceKit/productContent.js';
import { areas, areaPath } from './areas.js';

export const uiuxFaqs = [
  ["What’s your approach to UI/UX design?", "We focus on user-centered design, beginning with research, wireframes, and prototypes, then final UI using modern design systems."],
  ["Which tools do you use for designing?", "We use Figma, Adobe XD, Sketch, and InVision for UI/UX design and collaboration."],
  ["Do you conduct user testing?", "Yes, we conduct usability testing sessions to ensure the design meets user expectations before finalizing."],
  ["Can you work with our existing brand guidelines?", "Definitely. We incorporate your branding, color schemes, and fonts to ensure consistency across all platforms."],
  ["Will the design be responsive and mobile-friendly?", "Yes, we design mobile-first and ensure responsiveness across all devices using grids and adaptive layouts."],
  ["Do you provide interactive prototypes?", "Yes, our designs are shared as interactive prototypes so stakeholders can review and give feedback before development."],
];

export const seoFaqs = [
  ["What is SEO and why is it important for my business?", "SEO (Search Engine Optimization) improves your website’s visibility in search engines like Google, helping potential customers find you organically and increasing traffic without paid ads."],
  ["What’s the difference between on-page and off-page SEO?", "On-page SEO focuses on optimizing your website content, meta tags, and structure. Off-page SEO involves building backlinks, social signals, and improving your site’s authority externally."],
  ["How long does it take to see SEO results?", "SEO is a long-term strategy. Typically, noticeable improvements in rankings and traffic appear within 3–6 months, depending on competition and effort."],
  ["Do you perform keyword research?", "Yes, we conduct thorough keyword research using tools like SEMrush and Google Keyword Planner to target terms your audience is actively searching for."],
  ["Will you optimize my website's speed and mobile usability?", "Absolutely. We optimize load speed, mobile responsiveness, and Core Web Vitals to enhance both user experience and SEO rankings."],
  ["Do you provide SEO reports and analytics?", "Yes, we provide monthly SEO reports showing keyword rankings, traffic, backlinks, technical issues, and suggested improvements."],
];

export const socialFaqs = [
  ["What is social media marketing and why is it important?", "Social media marketing uses platforms like Facebook, Instagram, LinkedIn, and Twitter to promote your brand, build relationships, and drive targeted traffic to your business."],
  ["Which platforms do you manage?", "We manage Facebook, Instagram, LinkedIn, Twitter, Pinterest, and YouTube — based on where your target audience is most active."],
  ["Do you create content for social media posts?", "Yes, we handle everything from strategy and content planning to creating graphics, writing captions, and scheduling posts."],
  ["Can you run paid ad campaigns on social media?", "Absolutely. We create and manage paid ad campaigns with targeting, A/B testing, and optimization for conversions and engagement."],
  ["How do you measure the effectiveness of campaigns?", "We track reach, engagement, follower growth, clicks, and conversions using analytics tools and provide detailed monthly reports."],
  ["Will you help grow my audience organically?", "Yes, we use a combination of consistent posting, hashtags, engagement strategies, and community building to grow your audience over time."],
];

export const contentFaqs = [
  ["What is your approach to content marketing?", "We develop a strategy based on your brand goals, target audience, and channels. Then we create SEO-optimized content tailored for engagement and conversion."],
  ["What types of content do you create?", "We create blogs, articles, social media posts, infographics, videos, email newsletters, and case studies based on your business objectives."],
  ["Do you handle content planning and scheduling?", "Yes, we offer complete editorial planning, including content calendars, topic research, and scheduled publishing across platforms."],
  ["Can you optimize content for SEO?", "Absolutely. We ensure all content includes relevant keywords, proper structure, and meta tags to improve search engine visibility."],
  ["Do you offer content writing only in English?", "While English is our primary language, we can accommodate content in other languages depending on project requirements."],
  ["How do you measure content marketing success?", "We track performance through metrics like traffic, engagement, lead generation, and conversions using tools like Google Analytics and social insights."],
];

export const digitalFaqs = [
  ["What services are included in your digital marketing package?", "Our digital marketing services include SEO, social media marketing, email marketing, PPC campaigns, and analytics tracking."],
  ["How do you develop a digital marketing strategy?", "We analyze your business, competitors, and target audience to create a tailored digital strategy that aligns with your goals."],
  ["Do you manage social media accounts?", "Yes, we handle content creation, posting schedules, audience engagement, and performance monitoring across all major platforms."],
  ["Can you help with paid ad campaigns?", "Definitely. We manage PPC campaigns on Google Ads, Facebook, Instagram, and LinkedIn to drive targeted traffic and conversions."],
  ["How often do you report campaign performance?", "We provide detailed monthly reports with insights on traffic, engagement, ad performance, and actionable recommendations."],
  ["Will I have access to campaign data?", "Yes, we ensure full transparency. You’ll have access to dashboards and data, and we walk you through the results regularly."],
];

export const appFaqs = [
  ['Flutter or React Native—which fits my app?','We start with your user journeys, design needs, existing systems and team. Flutter suits a custom, cohesive visual approach; React Native brings React development and native platform components together. We assess integrations and prototype the important interactions before recommending a direction.'],
  ['What is the difference between an APK, an app bundle and a PWA?','An APK is an installable Android package. An Android App Bundle is a publishing format used to generate device-specific packages for Google Play delivery. A PWA is a web app that can offer installation and app-like features on supported browsers; capabilities vary by device and browser.'],
  ['Can you add AI to an existing app?','Yes—we can scope features such as knowledge search, conversational assistance, summaries or recommendations around your existing product. We first review data access, model costs, consent, quality checks and the fallback experience.'],
  ['Are the phone screens above completed client apps?','The animated phone screens are illustrative product concepts showing possible experiences. The selected-work section uses projects and screenshots from our existing portfolio. We will discuss relevant experience and the exact scope for your project.'],
  ['Can we begin with a focused first release?','Yes. We can define the essential user journey, create a prototype and plan a focused first version. Design, development, testing and release preparation are estimated against an agreed scope rather than a generic timeline or price.'],
  ['What happens after launch?','We can plan crash monitoring, analytics, OS compatibility, maintenance and feature improvements with you. Ownership, handover and ongoing support are agreed as part of the project scope.'],
];

export const homeFaqs = [
  ['What can we build together?', 'Websites, web applications, mobile apps, custom software and complete digital identities. We also support SEO, content and digital marketing, so the experience keeps working after launch.'],
  ['Can you redesign our existing website?', 'Yes. We can rethink the experience, improve the interface and rebuild the parts that are holding you back. We start by understanding what works and what needs to change.'],
  ['How does a project start?', 'Tell us about your business, your idea and your priorities. We discuss the scope, agree on the deliverables and timeline, then move into design and development.'],
  ['Do you work with startups and growing businesses?', 'Yes. We help both new ventures and established teams, shaping the project around your current needs and the next stage of your business.'],
];

// Route path -> FAQ pairs, for the structured data.
export const faqsByPath = {
  '/': homeFaqs,
  '/webdevelopment': productPages.webdevelopment.faqs,
  '/webdesign': productPages.webdesign.faqs,
  '/softwaredevelopment': productPages.softwaredevelopment.faqs,
  '/appdevelopment': appFaqs,
  '/uiuxdesign': uiuxFaqs,
  '/seo': seoFaqs,
  '/socialmediamarketing': socialFaqs,
  '/contentmarketing': contentFaqs,
  '/digitalmarketing': digitalFaqs,
  // Local area pages (src/seo/areas.js)
  ...Object.fromEntries(areas.map((a) => [areaPath(a.slug), a.faqs])),
};
