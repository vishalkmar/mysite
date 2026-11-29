import RippleGrid from "../Ui/background/RippleGrid";
import ServiceHero from "../Ui/ServiceHero";

export default function HeroWebDesignBanner() {
  return (
    <ServiceHero
      shade="strong"
      background={<RippleGrid enableRainbow={false} gridColor="#0087ff" rippleIntensity={0.27} gridSize={11} gridThickness={15} mouseInteraction={true} mouseInteractionRadius={1.2} opacity={1} />}
      eyebrow="Website design services"
      title="Designed to be felt."
      accent="Built to be used."
      wordsLabel="We design"
      words={["Brand websites", "Landing pages", "Online stores", "Portfolio sites", "Product websites"]}
      description="Modern, responsive website design with a clear story, a confident visual identity and journeys that turn visitors into customers."
      chips={["Responsive layouts", "Visual identity", "Figma prototypes", "Conversion-focused"]}
    />
  );
}
