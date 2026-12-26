const skills = [
  {
    id: "01",
    icon: "</>",
    iconClass: "icon-code",
    title: "Front-end craft",
    description:
      "Responsive interfaces built with semantic HTML, modern CSS and JavaScript.",
    technologies: [
      "HTML | React | React Native | Next.js | RTK | UI Kit",
      "Advanced CSS | Responsive layouts | Tailwind CSS | Motion",
      "JavaScript | TypeScript | Java | Local Storage",
    ],
  },
  {
    id: "02",
    icon: "↗",
    iconClass: "icon-motion",
    title: "Backend & Database",
    description:
      "Scalable backend systems, secure authentication and efficient database management.",
    technologies: [
      "Express | TypeORM | Sequelize | Auth | Validation",
      "Node.js | NestJS | PHP & Laravel | Python",
      "MongoDB | SQL | PostgreSQL | IndexedDB",
    ],
  },
  {
    id: "03",
    icon: "✳",
    iconClass: "icon-design",
    title: "Integration & others",
    description:
      "Connecting applications, services and creative tools to build seamless digital experiences, streamline workflows and deliver practical solutions.",
    technologies: [
      "REST API Integration | Payment getway | RRA | Chat box",
      "Git version controll | Github & Gitlab work follow and action",
      "Figma | Photoshop | computer literancy",
    ],
  },
];

export default function Skills() {
  return (
    <>
      <div className="section-top">
        <p className="eyebrow">01 / WHAT I BRING</p>
        <span className="section-index">SKILLS & APPROACH</span>
      </div>

      <div className="section-heading">
        <h2 id="skills-title">
          Good work starts
          <br />
          with <em>good foundations.</em>
        </h2>
        <p>
          I combine front-end development, backend engineering, database
          management and third-party integrations with thoughtful design
          practices to build functional, scalable and user-friendly digital
          solutions.
        </p>
      </div>

      <div className="skill-grid">
        {skills.map((skill) => (
          <article className="skill-card" key={skill.id}>
            <span className="skill-no">{skill.id}</span>

            <div className={`skill-icon ${skill.iconClass}`} aria-hidden="true">
              {skill.icon}
            </div>

            <h3>{skill.title}</h3>
            <p>{skill.description}</p>

            <ul>
              {skill.technologies.map((technology, index) => (
                <li key={index}>{technology}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </>
  );
}
