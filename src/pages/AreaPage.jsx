import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, MapPin, Phone, MessageCircle, Check } from "lucide-react";
import Header from "../header";
import Footer from "../footer";
import { SkSection, SkHead, SkFAQ, SkCTA } from "../serviceKit/ServiceKit";
import { SkWebProjects } from "../serviceKit/Projects";
import { byIds } from "../serviceKit/projectData";
import { areaBySlug, areaPath } from "../seo/areas";
import { routes } from "../seo/routes";
import { site } from "../seo/site";
import "./AreaPage.css";

/*
 * Local landing page for one locality in East / North East Delhi
 * (/website-development-<slug>). All text comes from src/seo/areas.js; the same data
 * feeds this page's schema (Service + FAQPage), the sitemap and llms.txt.
 */
const services = routes.filter((r) => r.service && !r.area);
const PROJECTS = ["seychelles", "xclusiveoman", "callingkaro", "shriyamuna", "devshay", "mcti"];
const phoneHref = `tel:${site.telephone.replace(/-/g, "")}`;

export default function AreaPage() {
  const { pathname } = useLocation();
  const slug = pathname.replace(/\/+$/, "").replace("/website-development-", "");
  const area = areaBySlug[slug] || areaBySlug.shahdara;
  const nearby = area.nearby.map((s) => areaBySlug[s]).filter(Boolean);

  return (
    <>
      <Header />
      <main className="area-page">
        {/* Hero */}
        <SkSection className="area-hero" label={`Website and app development in ${area.name}`}>
          <SkHead
            as="h1"
            eyebrow={`Website & app development · ${area.name}`}
            index="East Delhi"
            title="Websites, apps & software"
            accent={`in ${area.name}, Delhi.`}
            copy={area.lead}
          />
          <ul className="area-facts" data-nx-reveal>
            <li><Check size={16} aria-hidden="true" /> Websites from ₹6,999</li>
            <li><Check size={16} aria-hidden="true" /> Ready in 2–15 days</li>
            <li><MapPin size={16} aria-hidden="true" /> Office in Welcome, near {area.name}</li>
            <li><Check size={16} aria-hidden="true" /> Meet us in person</li>
          </ul>
          <div className="area-actions" data-nx-reveal>
            <a className="sk-button" href={`${site.whatsapp}?text=${encodeURIComponent(`Hi NexaTech, I am in ${area.name} and would like to discuss a website.`)}`} target="_blank" rel="noopener noreferrer"><MessageCircle size={18} aria-hidden="true" /> WhatsApp us</a>
            <a className="sk-link" href={phoneHref}><Phone size={16} aria-hidden="true" /> Call {site.telephone.replace(/^\+91-?(\d{5})(\d{5})$/, "+91 $1 $2")}</a>
          </div>
        </SkSection>

        {/* Local context */}
        <SkSection className="area-local" label={`Businesses in ${area.name}`}>
          <SkHead eyebrow={`Businesses in ${area.name}`} title={`Built for ${area.name}`} accent="businesses." />
          <div className="area-local__grid">
            <p className="area-prose" data-nx-reveal>{area.context}</p>
            <ul className="area-list" data-nx-reveal>
              {area.focus.map((item) => <li key={item}><Check size={16} aria-hidden="true" /> {item}</li>)}
            </ul>
          </div>
        </SkSection>

        {/* Services */}
        <SkSection className="area-services" label="Services">
          <SkHead
            eyebrow="What we build"
            index={`${String(services.length).padStart(2, "0")} services`}
            title={`Our services in ${area.name}`}
            accent="and across Delhi."
            copy="One team for design, development and marketing. Every project gets a fixed quote and timeline before we start."
          />
          <div className="area-service-grid">
            {services.map((s) => (
              <Link key={s.path} to={s.path} className="area-service" data-nx-reveal>
                <h3>{s.name} in {area.name} <ArrowUpRight size={16} aria-hidden="true" /></h3>
                <p>{s.description}</p>
              </Link>
            ))}
          </div>
        </SkSection>

        <SkWebProjects
          heading={{ eyebrow: "Recent work", title: "Projects we have", accent: "designed and shipped.", copy: "Websites, platforms and apps built by NexaTech Innovation for businesses in India and abroad." }}
          projects={byIds(PROJECTS)}
        />

        <SkFAQ
          heading={{ eyebrow: `${area.name} FAQ`, title: "Questions from", accent: `${area.name}.` }}
          faqs={area.faqs.map(([question, answer]) => ({ question, answer }))}
        />

        {/* Nearby areas */}
        <SkSection className="area-nearby" label="Nearby areas">
          <SkHead eyebrow="Nearby areas" title="We also work with businesses in" accent="neighbouring areas." />
          <ul className="area-chips" data-nx-reveal>
            {nearby.map((a) => (
              <li key={a.slug}><Link to={areaPath(a.slug)}>Website development in {a.name}</Link></li>
            ))}
            <li><Link to="/areas">All areas we serve</Link></li>
          </ul>
        </SkSection>

        <SkCTA eyebrow={`Start your project in ${area.name}`} title="Let’s put your" accent="business online." copy={`Call or WhatsApp ${site.telephone.replace(/^\+91-?(\d{5})(\d{5})$/, "+91 $1 $2")}, or visit us at R-11 Welcome, Shahdara.`} />
      </main>
      <Footer />
    </>
  );
}
