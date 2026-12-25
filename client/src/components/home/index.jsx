import React from "react";
import HelloSection from "./hello";

function Index() {
  return (
      <main>
        <section className="welcome section-wrap" id="home" aria-labelledby="welcome-title">
           <HelloSection/>
        </section>
      </main>
  );
}
export default Index;
