import { GSection } from "../share";
import Image1 from "@/assets/project/cervise.png";
import Image2 from "@/assets/project/kotwinya.png";
import Image3 from "@/assets/project/task.png";
import Image4 from "@/assets/project/resto.png";
import Image5 from "@/assets/project/cv.png";

const projects = [
  {
    image: Image1,
    name: "Community Service",
    category: "Service Marketplace",
    description:
      "A service booking platform that helps customers find and request services, manage bookings, and follow each request from one place.",
    isLive: true,
    githubUrl: "https://github.com/Alight-Rw/Community-Services",
    liveUrl: "https://community-service-online-booking.netlify.app/",
  },
  {
    image: "",
    name: "Smart Locker",
    category: "Mobile app",
    description:
      "A mobile app for managing smart locker access and keeping locker activity easy to follow.",
    isLive: true,
    githubUrl: "https://github.com/Gedeotwiz/smart-locker-app",
    liveUrl: "https://community-service-online-booking.netlify.app/",
  },
  {
    image: Image2,
    name: "Kotwinya Soaps",
    category: "E-commerce",
    description:
      "An online storefront for exploring and shopping Kotwinya’s soap products.",
    isLive: true,
    githubUrl: "https://github.com/Gedeotwiz/KOTWINYA",
    liveUrl: "https://kotwinya-soaps.netlify.app/",
  },
  {
    image: Image3,
    name: "Task Board",
    category: "Helping app",
    description:
      "A task board for organizing work, keeping tasks visible, and tracking what needs to be done next.",
    isLive: true,
    githubUrl: "https://github.com/Gedeotwiz/TaskBoard",
    liveUrl: "https://gedeotwiz.github.io/TaskBoard/",
  },
  {
    image: Image5,
    name: "CV Builder",
    category: "Helping app",
    description:
      "A CV-building app that helps users bring their experience and skills together into a job-ready résumé.",
    isLive: true,
    githubUrl: "https://github.com/Gedeotwiz/cv-app",
    liveUrl: "https://cv-app-theta-six.vercel.app/",
  },
  {
    image: Image4,
    name: "Restaurant System",
    category: "Helping app",
    description:
      "A web-based system for supporting restaurant operations and keeping everyday service organized.",
    isLive: true,
    githubUrl: "https://github.com/Gedeotwiz/restaurant-system",
    liveUrl: "https://gedeotwiz.github.io/restaurant-system/",
  },
  {
    image: "",
    name: "Weather App",
    category: "Helping app",
    description:
      "A simple way to check weather conditions and get a clearer picture of what to expect throughout the day.",
    isLive: true,
    githubUrl: "https://github.com/Gedeotwiz/wheather-app",
    liveUrl: "https://gedeotwiz.github.io/wheather-app/",
  },
];

function ProjectLink({ href, label, children }) {
  if (!href) return null;

  return (
    <a
      className="about-project-link"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
    >
      {children}
    </a>
  );
}

export default function Projects() {
  return (
    <GSection
      className="about-projects section-wrap"
      id="projects"
      aria-labelledby="about-projects-title"
    >
      <div className="about-projects-heading">
        <div>
          <p className="eyebrow">SELECTED WORK / 01—</p>
          <h2 id="about-projects-title">
            Projects with <em>purpose.</em>
          </h2>
        </div>
        <p className="about-projects-intro">
          A selection of websites and applications I’ve built, from useful
          services to online stores.
        </p>
      </div>

      {projects.length ? (
        <div className="about-project-grid">
          {projects.map((project) => (
            <article className="about-project-card" key={project.name}>
              <div className="about-project-image-wrap">
                <img
                  className="about-project-image"
                  src={project.image}
                  alt={`${project.name} website screenshot`}
                  loading="lazy"
                />
                <span className="about-project-category">
                  {project.category}
                </span>
              </div>
              <div className="about-project-details">
                <div className="about-project-title-row">
                  <h3>{project.name}</h3>
                  <span
                    className={
                      project.isLive
                        ? "about-live"
                        : "about-live about-live-offline"
                    }
                  >
                    <span aria-hidden="true" />
                    {project.isLive ? "Live" : "Not live"}
                  </span>
                </div>
                <p>{project.description}</p>
                <div className="about-project-links">
                  <ProjectLink
                    href={project.githubUrl}
                    label={`View ${project.name} source on GitHub`}
                  >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.02-.7.08-.69.08-.69 1.13.08 1.73 1.16 1.73 1.16 1 .1.66 2.36 3.87 1.68.1-.72.4-1.21.72-1.49-2.48-.28-5.08-1.24-5.08-5.52 0-1.22.44-2.22 1.16-3-.12-.29-.5-1.42.11-2.96 0 0 .95-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.1-1.45 3.04-1.15 3.04-1.15.61 1.54.23 2.67.11 2.96.72.78 1.16 1.78 1.16 3 0 4.29-2.6 5.23-5.09 5.5.4.35.76 1.03.76 2.08V22c0 .3.2.64.77.53A11.1 11.1 0 0 0 12 .9Z" />
                    </svg>
                    <span>GitHub</span>
                  </ProjectLink>
                  {project.isLive && (
                    <ProjectLink
                      href={project.liveUrl}
                      label={`Visit ${project.name}`}
                    >
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M14 3h7v7m-.5-6.5L11 13m7 0v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                      </svg>
                      <span>Visit website</span>
                    </ProjectLink>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <p className="about-project-empty">
          Project details are being added. Check back soon to explore the work.
        </p>
      )}
    </GSection>
  );
}
