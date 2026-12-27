
import { Suspense, useEffect, useLayoutEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation, Navigate } from "react-router-dom"
import { pages, pagesByPath } from "./routePages";
const { Home, About, WebDevelopment, AppDevelopment, SoftwareDevelopment, WebDesign, UiUxdDevelopment, Contact, SEO, SocialMediaMarketing, ContentMarketing, DigitalMarketing, FAQPage, PrivacyPolicy, TermsAndConditions, AreasPage, AreaPage, NotFound } = pages;
import { areas, areaPath } from "./seo/areas";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import SocialSidebar from "./SocialSideBarIcons";
import GlobalPointerEffects from "./Ui/GlobalPointerEffects";
import PageCursor from "./Ui/cursurs/PageCursor";
import SeoManager from "./seo/SeoManager";
import RouteCursorEffects from "./Ui/cursurs/RouteCursorEffects";
// import Ribbons from "./Ui/cursurs/PattaRibbon";

/*
 * Makes page-to-page navigation feel instant:
 *  - hovering / touching an internal link starts loading that page's chunk right away;
 *  - only intentional links are warmed; never download the entire site in the background.
 * Chunks are cached by the browser, so the click then renders without a "Loading..." flash.
 */
function PrefetchPages() {
  useEffect(() => {
    const warmed = new Set();
    const warm = (path) => {
      const page = pagesByPath[path];
      if (!page || warmed.has(path)) return;
      warmed.add(path);
      page.load().catch(() => warmed.delete(path));
    };
    const onIntent = (e) => {
      const conn = navigator.connection;
      if (conn?.saveData || /2g/.test(conn?.effectiveType || "")) return;
      const a = e.target instanceof Element ? e.target.closest("a[href^='/']") : null;
      if (a && new URL(a.href).origin === location.origin) warm(new URL(a.href).pathname.replace(/\/$/, "") || "/");
    };
    document.addEventListener("pointerover", onIntent, { passive: true });
    document.addEventListener("touchstart", onIntent, { passive: true });
    document.addEventListener("focusin", onIntent);

    return () => {
      document.removeEventListener("pointerover", onIntent);
      document.removeEventListener("touchstart", onIntent);
      document.removeEventListener("focusin", onIntent);
    };
  }, []);
  return null;
}

// Soft fade-in on every page change. Opacity only: a transform here would break the
// position:fixed header inside each page.
function PageFade({ children }) {
  const { pathname } = useLocation();
  return <div key={pathname} className="page-fade">{children}</div>;
}

// New route = start at the top of the page (in-page #hash links still jump to their target).
function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useLayoutEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname, hash]);
  return null;
}


export default function App() {
    // After the first commit, entrance animations may run. Before that, the pre-rendered
    // snapshot shows the page in its final state (scripts/prerender.mjs).
    useEffect(() => { document.documentElement.classList.add("app-ready"); }, []);
  
    return (
        <BrowserRouter>
         <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />
            {/* <div style={{ height: '500px', position: 'relative', overflow: 'hidden'}}>
  <Ribbons
    baseThickness={29}
  />
</div> */}
<ScrollToTop />
<SeoManager />
<PrefetchPages />
<GlobalPointerEffects />
<RouteCursorEffects />
<PageCursor />

        <SocialSidebar/>
            <Suspense fallback={<div role="status" aria-label="Loading page" style={{ minHeight: "100svh", background: "var(--site-bg)" }} />}>
            <PageFade>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/hometwo" element={<Navigate to="/" replace />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/webdevelopment" element={<WebDevelopment/>} />
                <Route path="/appdevelopment" element={<AppDevelopment/>} />
                <Route path="/softwaredevelopment" element={<SoftwareDevelopment/>} />
                <Route path="/webdesign" element={<WebDesign />}/>
                <Route path="/uiuxdesign" element={<UiUxdDevelopment/>} />
                <Route path="/seo" element={<SEO />}/>
                <Route path="/socialmediamarketing" element={<SocialMediaMarketing/>} />
                <Route path="/contentmarketing" element={<ContentMarketing/>}/>
                <Route path="/digitalmarketing" element={<DigitalMarketing/>}/>
                <Route path="/faqs" element={<FAQPage />}/>
                <Route path="/privacy" element={<PrivacyPolicy />}/>
                  <Route path="/termsandconditions" element={<TermsAndConditions/>}/>
                <Route path="/areas" element={<AreasPage />} />
                {/* Local landing pages, one per area in src/seo/areas.js */}
                {areas.map((a) => <Route key={a.slug} path={areaPath(a.slug)} element={<AreaPage />} />)}
                <Route path="*" element={<NotFound />} />
            </Routes>
            </PageFade>
            </Suspense>
        </BrowserRouter>
    );
}
