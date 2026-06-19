import { PageHero } from "../../../components/PageHero";

export const StoreHero = (): JSX.Element => {
  const scrollToResources = () => {
    document.getElementById("resources-section")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <PageHero
      title="Qabas Store"
      subtitle="Fun & Educational Resources For Your Child"
      buttonText="Explore Products"
      onButtonClick={scrollToResources}
    />
  );
};

export default StoreHero;
