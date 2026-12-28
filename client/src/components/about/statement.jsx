import { GButton, GContainer, GHeader, GImage, GText } from "../share";
import Profile from "@/assets/jant.png";

export default function Statement() {
  return (
    <GContainer className="about-inner section-wrap">
      <GContainer className="about-content">
        <GText className="eyebrow about-eyebrow">
          ABOUT / A LITTLE INTRODUCTION
        </GText>
        <GHeader as="h1" id="about-title">
          I build for
          <br />
          <GText as="span">
            people and <em>possibility.</em>
          </GText>
        </GHeader>
        <GText className="about-copy">
          I’m a full-stack web and mobile developer who enjoys creating
          responsive, user-friendly applications. With four years of experience
          across frontend and backend development, I work with React, React
          Native, Next.js, Node.js and NestJS. I like solving practical
          problems, integrating services and collaborating with teams to make
          useful ideas real.
        </GText>
        <GContainer className="about-focus" aria-label="Areas of focus">
          <GContainer className="about-focus-list">
            <GText as="p">Experiance</GText>
            <GText as="span">4+</GText>
          </GContainer>
          <GContainer className="about-focus-list">
            <GText as="p">Project</GText>
            <GText as="span">10+</GText>
          </GContainer>
          <GContainer className="about-focus-list">
            <GText as="p">Company</GText>
            <GText as="span">5+</GText>
          </GContainer>
          <GContainer className="about-focus-list">
            <GText as="p">App</GText>
            <GText as="span">3+</GText>
          </GContainer>
          <GContainer className="about-focus-list">
            <GText as="p">Connection</GText>
            <GText as="span">250+</GText>
          </GContainer>
        </GContainer>
        <GButton className="button button-bright about-home-link" to="/">
          Download my CV{" "}
          <GText as="span" aria-hidden="true">
            ↗
          </GText>
        </GButton>
      </GContainer>

      <GContainer className="about-visual">
        <GContainer
          className="about-orbit about-orbit-outer"
          aria-hidden="true"
        />
        <GContainer
          className="about-orbit about-orbit-inner"
          aria-hidden="true"
        />
        <GContainer className="about-portrait-frame">
          <GImage
            src={Profile}
            alt="Portrait of Gedeon"
            width="653"
            height="653"
            className="image"
          />
        </GContainer>
        <GContainer className="about-visual-label" aria-hidden="true">
          <GText as="span">BUILDING WITH PURPOSE</GText>
          <GText as="span" className="about-visual-mark">
            ✳
          </GText>
        </GContainer>
        <GContainer className="about-sticker" aria-hidden="true">
          CURIOUS
          <br />
          BY NATURE
        </GContainer>
      </GContainer>
    </GContainer>
  );
}
