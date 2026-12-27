import { GContainer, GHeader, GImage, GLink, GText } from "@/components/share";
import Profile from "@/assets/gedeon.jpeg";

function HelloSection() {
  return (
    <>
      <GContainer className="welcome-copy">
        <GText className="eyebrow">
          <GText as="span" className="status-dot"></GText> DEVELOPER · DESIGNER
          · PROBLEM SOLVER
        </GText>
        <GHeader as="h1" id="welcome-title">
          Hello, I’m
          <br />
          <GText as="span" className="name">
            Twizerimana Gedeon.
          </GText>
        </GHeader>
        <GText className="welcome-lead">
          I build thoughtful, accessible digital experiences with a little extra
          life in every interaction.
        </GText>
        <div className="welcome-actions">
          <GLink className="button button-bright" href="about/#projects">
            See my work <span aria-hidden="true">↓</span>
          </GLink>
          <GLink className="under-link" href="/contact">
            Get in touch <span aria-hidden="true">↗</span>
          </GLink>
        </div>
        <GText className="location">
          BASED IN KIGALI, RWANDA <span>✳</span> OPEN TO WORK ANY WHERE
        </GText>
      </GContainer>
      <GContainer className="portrait-wrap">
        <GContainer className="portrait-glow" aria-hidden="true"></GContainer>
        <GContainer className="portrait-card">
          <GImage
            src={Profile}
            alt="Portrait of Gedeon"
            width="653"
            height="769"
          />
          <GContainer className="portrait-caption">
            <GText as="span">BUILDING WITH PURPOSE</GText>
            <GText as="span" className="caption-icon" aria-hidden="true">
              ↗
            </GText>
          </GContainer>
        </GContainer>
        <GText as="span" className="orbit orbit-a" aria-hidden="true"></GText>
        <GText as="span" className="orbit orbit-b" aria-hidden="true"></GText>
        <GContainer className="hello-sticker" aria-hidden="true">
          HELLO
          <br />
          THERE <GText as="span">✳</GText>
        </GContainer>
        <GText className="portrait-note">
          A curious mind
          <br />
          and a keyboard.
        </GText>
      </GContainer>
    </>
  );
}
export default HelloSection;
