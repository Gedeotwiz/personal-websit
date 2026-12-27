import { GSection } from "../share";
import Statement from "./statement";
import Projects from "./projects";

export default function AboutComponent() {
  return (
    <GSection className="about" aria-labelledby="about-title">
      <Statement />
      <Projects />
    </GSection>
  );
}
