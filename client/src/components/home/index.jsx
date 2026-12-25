import HelloSection from "./hello";
import Skills from "./skills";

function Index() {
  return (
    <main>
      <section
        className="welcome section-wrap"
        id="home"
        aria-labelledby="welcome-title"
      >
        <HelloSection />
      </section>
      <div class="ticker" aria-label="Areas of focus">
      <div class="ticker-track" aria-hidden="true">DESIGN FRIENDLY INTERFACE <b>✳</b> PAYMENT GETWAY INTEGRATON <b>✳</b> WEB | MOBILE DEVELOPMENT
        <b>✳</b> FULL STACK DEVELOPMENT <b>✳</b> MENTALSHIP <b>✳</b> QUICK LEARNER <b>✳</b>
      </div>
    </div>
    <section class="skills section-wrap" id="skills" aria-labelledby="skills-title">
     <Skills/>
    </section>
    
    </main>
  );
}
export default Index;
