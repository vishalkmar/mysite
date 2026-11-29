import Ballpit from "../Ui/background/Balloon";
import ServiceHero from "../Ui/ServiceHero";

export default function HeroUIUXBanner() {
  return (
    <ServiceHero
      shade="soft"
      background={<Ballpit count={50} gravity={0.01} friction={0.987} wallBounce={0.95} followCursor={true} />}
      eyebrow="UI/UX design services"
      title="Interfaces people"
      accent="understand instantly."
      wordsLabel="We design"
      words={["Mobile apps", "SaaS dashboards", "Websites", "Design systems", "Interactive prototypes"]}
      description="User research, wireframes, prototypes and design systems that make your product clear, consistent and a pleasure to use."
      chips={["User research", "Wireframes", "Prototypes", "Design systems"]}
    />
  );
}
