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
      <div className="section-top">
        <p className="eyebrow">02 / WHERE I’VE GROWN</p>
        <span className="section-index">EXPERIENCE</span>
      </div>

      <div className="section-heading">
        <h2 id="projects-title">
          Work in <em>progress.</em>
        </h2>
        <p>
          A path through software development, team leadership and helping
          others learn to build.
        </p>
      </div>

      <div className="experience-layout">
        <div className="experience-list">
          {visibleExperiences.map((experience) => (
            <article
              className="experience-item"
              key={`${experience.organization}-${experience.period}`}
            >
              <span
                className={`experience-marker marker-${experience.accent}`}
                aria-hidden="true"
              />
              <div className="experience-item-heading">
                <div>
                  <h3>{experience.role}</h3>
                  <p className="experience-company">
                    <strong>{experience.organization}</strong>
                    <span> · {experience.location}</span>
                  </p>
                </div>
                <span className="experience-period">{experience.period}</span>
              </div>
              <ul>
                {experience.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </article>
          ))}
          <button
            className="experience-toggle"
            type="button"
            onClick={() => setShowAllExperiences((showing) => !showing)}
            aria-expanded={showAllExperiences}
          >
            {showAllExperiences
              ? "Show less"
              : `Show more (${experiences.length - 3})`}
            <span aria-hidden="true">{showAllExperiences ? "↑" : "↓"}</span>
          </button>
        </div>

        <aside className="github-card" aria-labelledby="github-title">
          <div className="github-card-top">
            <span className="github-mark" aria-hidden="true">
              GH
            </span>
            <span className="section-index">OPEN SOURCE / PRACTICE</span>
          </div>
          <h3 id="github-title">Building, one day at a time.</h3>
          <p>My GitHub contribution activity</p>
          <div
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
          </div>
          <div
            className="github-legend"
            role="img"
            aria-label="Contribution activity scale from no activity to high activity"
          >
            <span className="github-legend-swatch" />
            <span className="github-legend-swatch" />
            <span className="github-legend-swatch" />
            <span className="github-legend-swatch" />
            <span className="github-legend-swatch" />
          </div>
          <a
            className="github-profile-link"
            href="https://github.com/Gedeotwiz"
            target="_blank"
            rel="noreferrer"
          >
            View GitHub profile <span aria-hidden="true">↗</span>
          </a>
        </aside>
      </div>
    </>
  );
}

export default Experience;
