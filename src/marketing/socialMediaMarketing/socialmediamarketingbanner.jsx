import WarpSpeed from "../../Ui/background/WarpSpeed";
import ServiceHero from "../../Ui/ServiceHero";

export default function HeroSocialMediaBanner() {
  return (
    <ServiceHero
      shade="soft"
      background={<WarpSpeed />}
      eyebrow="Social media marketing"
      title="Stories that stop"
      accent="the scroll."
      wordsLabel="We create"
      words={["Reels & shorts", "Instagram & Facebook ads", "Creative campaigns", "Community management", "Social analytics"]}
      description="Social media strategy, creative content and paid campaigns that grow your audience and turn followers into customers."
      chips={["Content calendars", "Reels & creatives", "Paid social ads", "Insights & reporting"]}
    />
  );
}
