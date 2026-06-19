import { PageHero } from "../../../components/PageHero";

export const HeroSectionAbout = (): JSX.Element => {
  return (
    <PageHero
      title="About Us"
      subtitle="Illuminating Young Minds with Faith & Joy"
      buttonText="Discover Our Story"
      onButtonClick={() =>
        document.getElementById("about-section")?.scrollIntoView({ behavior: "smooth" })
      }
    />
  );
};
