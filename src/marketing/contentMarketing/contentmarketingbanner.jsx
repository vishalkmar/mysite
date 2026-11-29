import LuminousParticleOcean from "../../ApexUI-Kit/LuminousParticleOcean/LuminousParticleOcean.jsx";
import ServiceHero from "../../Ui/ServiceHero";

export default function HeroContentMarketingBanner() {
  return (
    <ServiceHero
      shade="soft"
      className="content-marketing-hero"
      heroProps={{ "data-pause-pointer-effects": true }}
      background={<LuminousParticleOcean sphereCount={100} sphereColor="#67d9ed" interactionStrength={15} separation={4} bgColor1="var(--site-bg)" bgColor2="#050915" />}
      eyebrow="Content marketing services"
      title="Words that build"
      accent="trust and traffic."
      wordsLabel="We write"
      words={["SEO articles", "Website copy", "Brand stories", "Video scripts", "Email newsletters"]}
      description="Content strategy and writing that answers your customers' questions, earns search visibility and moves people to act."
      chips={["Content strategy", "SEO blog posts", "Copywriting", "Newsletters"]}
    />
  );
}
