import { Header, Footer } from "../../layouts";
import {OurProgramsSection} from "./sections/OurProgramsSection";
export const ProgramsPage = (): JSX.Element => {
  return (
    <main className="flex w-full flex-col overflow-x-hidden" >
      <Header />
      <OurProgramsSection />

      <Footer />
    </main>
  );
};
