import HelloSection from "./hello";
import Skills from "./skills";
import Experience from "./experience";
import Blogs from "./blogs";

function Index() {
  return (
    <main>
      <section
        className="welcome section-wrap"
        id="home"
        aria-labelledby="welcome-title"
      >
        <HelloSection />
        {/* <div class="ticker" aria-label="Areas of focus">
      <div class="ticker-track" aria-hidden="true">DESIGN FRIENDLY INTERFACE <b>✳</b> PAYMENT GETWAY INTEGRATON <b>✳</b> WEB | MOBILE DEVELOPMENT
        <b>✳</b> FULL STACK DEVELOPMENT <b>✳</b> MENTALSHIP <b>✳</b> QUICK LEARNER <b>✳</b>
      </div>
    </div> */}
      </section>

      <section
        class="skills section-wrap"
        id="skills"
        aria-labelledby="skills-title"
      >
        <Skills />
      </section>
      <section
        className="experience section-wrap"
        id="experience"
        aria-labelledby="experience-title"
      >
        <Experience />
      </section>
      <section
        className="blogs section-wrap"
        id="blogs"
        aria-labelledby="blogs-title"
      >
        <Blogs />
      </section>
    </main>
  );
}
export default Index;
