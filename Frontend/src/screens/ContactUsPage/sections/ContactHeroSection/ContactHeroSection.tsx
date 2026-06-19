import { PageHero } from "../../../../components/PageHero";

export const ContactHeroSection = (): JSX.Element => {
  return (
    <PageHero
      title="Contact Us"
      subtitle="Any question or remarks? Just write us a message!"
      buttonText="Get in Touch"
      onButtonClick={() => document.getElementById("contact-form")?.scrollIntoView({ behavior: "smooth" })}
    />
  );
};
