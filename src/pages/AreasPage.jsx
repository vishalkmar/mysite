import { Link } from "react-router-dom";
import { ArrowUpRight, MapPin, Check } from "lucide-react";
import Header from "../header";
import Footer from "../footer";
import { SkSection, SkHead, SkCTA } from "../serviceKit/ServiceKit";
import { areas, areaPath } from "../seo/areas";
import "./AreaPage.css";

/* /areas — hub for the local landing pages in East and North East Delhi (src/seo/areas.js). */
export default function AreasPage() {
  return (
    <>
      <Header />
      <main className="area-page">
        <SkSection className="area-hero" label="Areas we serve">
          <SkHead
            as="h1"
            eyebrow="Areas we serve"
            index={`${String(areas.length).padStart(2, "0")} areas`}
            title="Web & app development in"
            accent="East & North East Delhi."
            copy="NexaTech Innovation works from R-11 Welcome, Shahdara. We build websites, online stores, mobile apps and custom software for businesses in the neighbourhoods around us — and you can meet us in person."
          />
          <ul className="area-facts" data-nx-reveal>
            <li><Check size={16} aria-hidden="true" /> Websites from ₹6,999</li>
            <li><Check size={16} aria-hidden="true" /> Ready in 2–15 days</li>
            <li><MapPin size={16} aria-hidden="true" /> Office in Welcome, Shahdara</li>
          </ul>
        </SkSection>

        <SkSection className="area-services" label="Areas">
          <SkHead eyebrow="Choose your area" title="Local web, app and marketing team" accent="near you." />
          <div className="area-service-grid">
            {areas.map((a) => (
              <Link key={a.slug} to={areaPath(a.slug)} className="area-service" data-nx-reveal>
                <h3>Website development in {a.name} <ArrowUpRight size={16} aria-hidden="true" /></h3>
                <p>{a.lead}</p>
              </Link>
            ))}
          </div>
        </SkSection>

        <SkCTA eyebrow="Not on the list?" title="We work across" accent="Delhi and beyond." copy="Most of our projects run remotely too, for clients across India and abroad." />
      </main>
      <Footer />
    </>
  );
}
