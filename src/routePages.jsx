import { lazy, useState } from "react";
import { areas, areaPath } from "./seo/areas";

/*
 * Route code-splitting: each page is its own chunk, so the first load stays small.
 * Production HTML preloads only the requested route (scripts/build-route-pages.mjs) and
 * ships that page pre-rendered (scripts/prerender.mjs).
 *
 * lazyPage() behaves like React.lazy, with one difference: once a page's module has
 * loaded, it renders synchronously. main.jsx loads the current page before the first
 * render, so React replaces the pre-rendered HTML with the same page in one step —
 * no empty Suspense fallback flashes in between.
 */
function lazyPage(importer) {
  let Loaded = null;
  const load = () => importer().then((module) => { Loaded = module.default; return module; });
  const Lazy = lazy(load);
  function Page(props) {
    // Decided once per mount, so a page never switches component type (and remounts) later.
    const [Ready] = useState(() => Loaded);
    return Ready ? <Ready {...props} /> : <Lazy {...props} />;
  }
  Page.load = load;
  return Page;
}

export const pages = {
  Home: lazyPage(() => import("./Home")),
  About: lazyPage(() => import("./AboutComponents/About")),
  WebDevelopment: lazyPage(() => import("./webDevelopment/webDevelopment")),
  AppDevelopment: lazyPage(() => import("./appDevelopment/AppDevelopment")),
  SoftwareDevelopment: lazyPage(() => import("./SoftwareDevelopment/softwareDevelopment")),
  WebDesign: lazyPage(() => import("./WebDesign/webDesign")),
  UiUxdDevelopment: lazyPage(() => import("./UiUxDesign/UiUxDevelopment")),
  Contact: lazyPage(() => import("./contactComponents/contact")),
  SEO: lazyPage(() => import("./marketing/SEO/SEO")),
  SocialMediaMarketing: lazyPage(() => import("./marketing/socialMediaMarketing/socialMediaMarketing")),
  ContentMarketing: lazyPage(() => import("./marketing/contentMarketing/contentMarketing")),
  DigitalMarketing: lazyPage(() => import("./marketing/digitalMarketing/digitalMarketing")),
  FAQPage: lazyPage(() => import("./pages/faqs")),
  PrivacyPolicy: lazyPage(() => import("./pages/privacypolacy")),
  TermsAndConditions: lazyPage(() => import("./pages/termsandconditions")),
  AreasPage: lazyPage(() => import("./pages/AreasPage")),
  AreaPage: lazyPage(() => import("./pages/AreaPage")),
  NotFound: lazyPage(() => import("./notfound")),
};

// Path -> page, used to warm a page's code before the user clicks its link.
export const pagesByPath = {
  "/": pages.Home,
  "/about": pages.About,
  "/webdevelopment": pages.WebDevelopment,
  "/appdevelopment": pages.AppDevelopment,
  "/softwaredevelopment": pages.SoftwareDevelopment,
  "/webdesign": pages.WebDesign,
  "/uiuxdesign": pages.UiUxdDevelopment,
  "/contact": pages.Contact,
  "/seo": pages.SEO,
  "/socialmediamarketing": pages.SocialMediaMarketing,
  "/contentmarketing": pages.ContentMarketing,
  "/digitalmarketing": pages.DigitalMarketing,
  "/faqs": pages.FAQPage,
  "/privacy": pages.PrivacyPolicy,
  "/termsandconditions": pages.TermsAndConditions,
  "/areas": pages.AreasPage,
  // One local landing page per area (src/seo/areas.js), all served by AreaPage.
  ...Object.fromEntries(areas.map((a) => [areaPath(a.slug), pages.AreaPage])),
};

const normalize = (pathname) => pathname.replace(/\/+$/, "").toLowerCase() || "/";

/* Loads the page for a URL (NotFound for unknown paths). Never rejects. */
export function preloadPage(pathname) {
  const page = pagesByPath[normalize(pathname)] || (normalize(pathname) === "/hometwo" ? null : pages.NotFound);
  return page ? page.load().catch(() => {}) : Promise.resolve();
}
