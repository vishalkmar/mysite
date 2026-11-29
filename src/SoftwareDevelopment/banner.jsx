import Galaxy from "../Ui/background/Galaxy";
import ServiceHero from "../Ui/ServiceHero";

export default function GalaxyHeroBanner() {
  return (
    <ServiceHero
      shade="strong"
      background={<Galaxy mouseRepulsion mouseInteraction density={2.7} glowIntensity={0.7} saturation={0} hueShift={140} twinkleIntensity={0.3} rotationSpeed={0.1} repulsionStrength={2} autoCenterRepulsion={0} starSpeed={0.5} speed={1} />}
      eyebrow="Custom software development"
      title="Software shaped around"
      accent="the way you work."
      wordsLabel="We build"
      words={["CRM & sales tools", "ERP & operations", "AI copilots", "Booking engines", "Business dashboards"]}
      description="Custom software that connects your teams, data and workflows — from a focused first release to a platform that grows with you."
      chips={["Workflow automation", "Integrations & APIs", "Role-based access", "AI features"]}
    />
  );
}
