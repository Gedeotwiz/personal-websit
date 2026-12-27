import { GButton, GContainer, GHeader, GLink, GText } from "@/components/share";
import { useState } from "react";
import { GitHubCalendar } from "react-github-calendar";

const experiences = [
  {
    role: "Full Stack Developer",
    organization: "SixCode Academy",
    location: "Remote",
    period: "Oct 2026 – Present",
    details: [
      "Teaching advanced HTML and CSS through practical projects.",
      "Setting up project builds with Webpack and implementing form validation and error handling.",
    ],
    accent: "mint",
  },
  {
    role: "ICT Coding Facilitator",
    organization: "Alight Rwanda–Uganda",
    location: "Rwanda–Uganda",
    period: "Jan 2026 – Present",
    details: [
      "Facilitate journal software developers’ learning and growth.",
      "Support mentoring, project management and team leadership.",
    ],
    accent: "orange",
  },
  {
    role: "Full Stack Mobile and Web Developer",
    organization: "TECHR Limited (Easy Rent)",
    location: "Kanombe, Kicukiro",
    period: "Nov 2026 – Present",
    details: [
      "Contribute to Easy Rent, a platform for managing landlord and tenant relationships.",
      "Build web features with Laravel and PHP, and mobile features with React Native and Expo.",
      "Integrate MoMo, Airtel Money, credit card payments and RRA services.",
    ],
    accent: "orange",
  },
  {
    role: "Full Stack Mobile Developer",
    organization: "MPost.global",
    location: "Nyarugenge",
    period: "Jul 2025 – Jan 2026",
    details: [
      "Build mobile experiences with reusable components, including UI Kitten, and develop confidence working toward international scale.",
      "Integrate MoMo, Airtel Money and credit card payments.",
    ],
    accent: "violet",
  },
  {
    role: "Full Stack Developer",
    organization: "Awesomity Lab",
    location: "Kimihurura",
    period: "Oct 2024 – Jun 2025",
    details: [
      "Built web and mobile applications from mockups using Next.js, NestJS, PostgreSQL, SQL and Ant Design.",
      "Collaborated with a team, assigned tasks, clarified requirements and worked with GitHub and GitLab workflows.",
    ],
    accent: "mint",
  },
  {
    role: "Technical Leadership Program Participant",
    organization: "Andela",
    location: "Nyarugenge",
    period: "Jan 2024 – Sep 2024",
    details: [
      "Developed with TypeScript, React Native and Expo, specializing in web and mobile applications.",
      "Practiced leadership, project management, team collaboration, communication and meeting preparation.",
    ],
    accent: "violet",
  },
  {
    role: "Coding Program Participant",
    organization: "Alight",
    location: "Rwanda",
    period: "Feb 2023 – Jan 2024",
    details: [
      "Built with HTML, CSS, Sass, JavaScript, React, Node.js, Redux, Figma and Tailwind CSS.",
      "Practiced Git version control and deployed projects with GitHub, MongoDB, Render and Netlify.",
    ],
    accent: "mint",
  },
];

function Experience() {
  const [showAllExperiences, setShowAllExperiences] = useState(false);
  const visibleExperiences = showAllExperiences
    ? experiences
    : experiences.slice(0, 3);

  return (
    <>
      <GContainer className="section-top">
        <GText className="eyebrow">02 / WHERE I’VE GROWN</GText>
        <GText as="span" className="section-index">
          EXPERIENCE
        </GText>
      </GContainer>

      <GContainer className="section-heading">
        <GHeader as="h2" id="experience-title">
          Work in <em>progress.</em>
        </GHeader>
        <GText>
          A path through software development, team leadership and helping
          others learn to build.
        </GText>
      </GContainer>

      <GContainer className="experience-layout">
        <GContainer className="experience-list">
          {visibleExperiences.map((experience) => (
            <article
              className="experience-item"
              key={`${experience.organization}-${experience.period}`}
            >
              <GText
                as="span"
                className={`experience-marker marker-${experience.accent}`}
                aria-hidden="true"
              />
              <GContainer className="experience-item-heading">
                <GContainer>
                  <GHeader as="h3">{experience.role}</GHeader>
                  <GText className="experience-company">
                    <strong>{experience.organization}</strong>
                    <GText as="span"> · {experience.location}</GText>
                  </GText>
                </GContainer>
                <GText as="span" className="experience-period">
                  {experience.period}
                </GText>
              </GContainer>
              <ul>
                {experience.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
          <GButton
            className="experience-toggle"
            type="button"
            onClick={() => setShowAllExperiences((showing) => !showing)}
            aria-expanded={showAllExperiences}
          >
            {showAllExperiences
              ? "Show less"
              : `Show more (${experiences.length - 3})`}
            <GText as="span" aria-hidden="true">
              {showAllExperiences ? "↑" : "↓"}
            </GText>
          </GButton>
        </GContainer>

        <aside className="github-card" aria-labelledby="github-title">
          <GContainer className="github-card-top">
            <GText as="span" className="github-mark" aria-hidden="true">
              GH
            </GText>
            <GText as="span" className="section-index">
              OPEN SOURCE / PRACTICE
            </GText>
          </GContainer>
          <GHeader as="h3" id="github-title">
            Building, one day at a time.
          </GHeader>
          <GText>My GitHub contribution activity</GText>
          <GContainer
            className="github-calendar-wrap"
            aria-label="GitHub contributions"
          >
            <GitHubCalendar
              username="Gedeotwiz"
              colorScheme="dark"
              blockSize={12}
              blockMargin={3}
              fontSize={12}
              showMonthLabels={false}
              showWeekdayLabels={false}
              showTotalCount={false}
              showColorLegend={false}
            />
          </GContainer>
          <GContainer
            className="github-legend"
            role="img"
            aria-label="Contribution activity scale from no activity to high activity"
          >
            <GText as="span" className="github-legend-swatch" />
            <GText as="span" className="github-legend-swatch" />
            <GText as="span" className="github-legend-swatch" />
            <GText as="span" className="github-legend-swatch" />
            <GText as="span" className="github-legend-swatch" />
          </GContainer>
          <GLink
            className="github-profile-link"
            href="https://github.com/Gedeotwiz"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub profile{" "}
            <GText as="span" aria-hidden="true">
              ↗
            </GText>
          </GLink>
        </aside>
      </GContainer>
    </>
  );
}

export default Experience;
