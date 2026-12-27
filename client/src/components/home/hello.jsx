import Profile from "@/assets/gedeon.jpeg";

function HelloSection() {
  return (
    <>
      <div className="welcome-copy">
        <p className="eyebrow">
          <span className="status-dot"></span> DEVELOPER · DESIGNER · PROBLEM
          SOLVER
        </p>
        <h1 id="welcome-title">
          Hello, I’m
          <br />
          <span className="name">Twizerimana Gedeon.</span>
        </h1>
        <p className="welcome-lead">
          I build thoughtful, accessible digital experiences with a little extra
          life in every interaction.
        </p>
        <div className="welcome-actions">
          <a className="button button-bright" href="about/#projects">
            See my work <span aria-hidden="true">↓</span>
          </a>
          <a className="under-link" href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </a>
        </div>
        <p className="location">
          BASED IN KIGALI, RWANDA <span>✳</span> OPEN TO WORK ANY WHERE
        </p>
      </div>
      <div className="portrait-wrap">
        <div className="portrait-glow" aria-hidden="true"></div>
        <div className="portrait-card">
          <img
            src={Profile}
            alt="Portrait of Gedeon"
            width="653"
            height="769"
          />
          <div className="portrait-caption">
            <span>BUILDING WITH PURPOSE</span>
            <span className="caption-icon" aria-hidden="true">
              ↗
            </span>
          </div>
        </div>
        <span className="orbit orbit-a" aria-hidden="true"></span>
        <span className="orbit orbit-b" aria-hidden="true"></span>
        <div className="hello-sticker" aria-hidden="true">
          HELLO
          <br />
          THERE <span>✳</span>
        </div>
        <p className="portrait-note">
          A curious mind
          <br />
          and a keyboard.
        </p>
      </div>
      <a className="scroll-cue" href="#skills">
        <span></span> SCROLL TO EXPLORE
      </a>
    </>
  );
}
export default HelloSection;
