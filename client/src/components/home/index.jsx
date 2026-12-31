import { GSection } from "@/components/share";
import HelloSection from "./hello";
import Skills from "./skills";
import Experience from "./experience";
import Blogs from "./blogs";

function Index() {
  return (
    <>
      <GSection
        className="welcome section-wrap"
        id="home"
        aria-labelledby="welcome-title"
      >
        <HelloSection />
      </GSection>

      <GSection
        className="skills section-wrap"
        id="skills"
        aria-labelledby="skills-title"
      >
        <Skills />
      </GSection>
      <GSection
        className="experience section-wrap"
        id="experience"
        aria-labelledby="experience-title"
      >
        <Experience />
      </GSection>
      <GSection
        className="blogs section-wrap"
        id="blogs"
        aria-labelledby="blogs-title"
      >
        <Blogs />
      </GSection>
    </>
  );
}
export default Index;
