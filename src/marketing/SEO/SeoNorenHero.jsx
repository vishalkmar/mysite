import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Breadcrumbs from "../../seo/Breadcrumbs";
import norenSource from "./nexatech-noren.html?raw";
import "./seoNorenHero.css";

/*
 * SEO page hero: the ThreeUI WovenCloth "washi" noren, rendered the same way the
 * component renders its variants (a sandboxed srcdoc iframe), from a copy that reads
 * NEXATECH / INNOVATION in the site's colours (./nexatech-noren.html).
 * The H1 stays in the page for search engines.
 */
export default function SeoNorenHero() {
  const clothRef = useRef(null);
  const [ready, setReady] = useState(false);
  // The cloth sizes its renderer from the iframe's window once at start, so create the
  // iframe only after its box has a real size (otherwise it renders at 0×0).
  useEffect(() => {
    const box = clothRef.current;
    const check = () => { if (box.clientWidth > 0 && box.clientHeight > 0) { setReady(true); return true; } return false; };
    if (check()) return;
    const observer = new ResizeObserver(() => { if (check()) observer.disconnect(); });
    observer.observe(box);
    return () => observer.disconnect();
  }, []);
  return (
    <section className="seo-hero" aria-labelledby="seo-hero-title">
      <div className="seo-hero__cloth" ref={clothRef}>
        {ready && (
          <iframe
            title="NexaTech Innovation noren — woven cloth animation"
            srcDoc={norenSource}
            sandbox="allow-scripts"
            loading="eager"
            style={{ display: "block", width: "100%", height: "100%", border: 0, background: "#020617" }}
          />
        )}
      </div>
      <div className="seo-hero__copy">
        <Breadcrumbs className="seo-hero__crumbs" />
        <h1 id="seo-hero-title"><span>SEO Services</span> Be found first by the right people.</h1>
        <div className="seo-hero__actions">
          <Link to="/contact" className="seo-hero__btn">Get a free SEO audit <ArrowRight size={17} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}
