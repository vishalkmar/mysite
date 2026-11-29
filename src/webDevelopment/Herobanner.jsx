import Plasma from "../Ui/background/Plazma";
import ServiceHero from "../Ui/ServiceHero";

export default function HeroBanner() {
  return (
    <ServiceHero
      shade="strong"
      background={<Plasma color="#edf6f7" speed={0.6} direction="forward" scale={1.15} opacity={0.9} mouseInteractive={true} />}
      eyebrow="Web development company"
      title="Websites that work"
      accent="as hard as you do."
      wordsLabel="We build"
      words={["Business websites", "E-commerce stores", "SaaS platforms", "Web apps & portals", "AI-powered products"]}
      description="Custom web development with React, Next.js, Node.js, Laravel, WordPress and Shopify — fast, secure and built to grow with your business."
      chips={["React & Next.js", "Node.js & Laravel", "WordPress & Shopify", "APIs & integrations"]}
    />
  );
}
