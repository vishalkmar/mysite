import seobanner from "../../serviceImages/software/seo-services-hero.webp";
import ServiceHero from "../../Ui/ServiceHero";

export default function HeroSEOBanner() {
  return (
    <ServiceHero
      shade="strong"
      background={<div style={{ position: "absolute", inset: 0, backgroundImage: `url(${seobanner})`, backgroundSize: "cover", backgroundPosition: "center" }} />}
      eyebrow="SEO services"
      title="Be found first"
      accent="by the right people."
      wordsLabel="We deliver"
      words={["Technical SEO", "Local SEO", "Keyword strategy", "On-page optimisation", "Content that ranks"]}
      description="Search engine optimisation that helps the right customers find you — technical audits, keyword research, on-page fixes and local SEO."
      chips={["SEO audits", "Keyword research", "Local SEO", "Monthly reporting"]}
    />
  );
}
