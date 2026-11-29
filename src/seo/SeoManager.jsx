import { useLayoutEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { findRoute } from './routes.js';
import { seoData, headTags } from './head.js';

const keyOf = (tag, attrs) =>
  tag === 'link' ? `link[rel="${attrs.rel}"]` : attrs.name ? `meta[name="${attrs.name}"]` : `meta[property="${attrs.property}"]`;

/*
 * Keeps <head> in sync on client-side navigation. The first load already has the
 * correct tags from the route's pre-built HTML; this only re-applies the same data.
 */
export default function SeoManager() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const data = seoData(findRoute(pathname));
    document.title = data.title;
    const wanted = headTags(data);
    const keys = new Set(wanted.map(([tag, attrs]) => keyOf(tag, attrs)));
    for (const [tag, attrs] of wanted) {
      let el = document.head.querySelector(keyOf(tag, attrs));
      if (!el) { el = document.createElement(tag); document.head.appendChild(el); }
      for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    }
    // A 404 has no canonical URL: drop tags the current page does not define.
    for (const selector of ['link[rel="canonical"]', 'meta[property="og:url"]']) {
      if (!keys.has(selector)) document.head.querySelector(selector)?.remove();
    }
    let script = document.getElementById('seo-jsonld');
    if (data.jsonLd) {
      if (!script) { script = document.createElement('script'); script.type = 'application/ld+json'; script.id = 'seo-jsonld'; document.head.appendChild(script); }
      script.textContent = JSON.stringify(data.jsonLd);
    } else script?.remove();
  }, [pathname]);
  return null;
}
