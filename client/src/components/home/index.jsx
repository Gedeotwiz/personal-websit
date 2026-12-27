import { GSection } from "@/components/share";
import HelloSection from "./hello";

function Index() {
  return (
    <main>
      <GSection
        className="welcome section-wrap"
        id="home"
        aria-labelledby="welcome-title"
      >
        <HelloSection />
      </GSection>
    </main>
  );
}
export default Index;
