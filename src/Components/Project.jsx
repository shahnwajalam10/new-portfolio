import { Github } from "lucide-react"
const projects = [
  {
    number: "01",
    title: "Employee Management System",
    repository: "Employee-Management-System",
    category: "Full-stack application",
    description: "A MERN system for employee records, roles, and organization-wide workflows with secure CRUD operations and role-based access.",
    tech: ["React", "Node.js", "MongoDB", "Express", "Tailwind", "JWT"],
  },
  {
    number: "02",
    title: "Candidate Referral System",
    repository: "Candidate-Referral-Platform",
    category: "SaaS platform",
    description: "A modern referral platform with real-time pipeline tracking, automated notifications, and a type-safe scalable backend.",
    tech: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Zod"],
  },
]

export default function Project() {
  return (
    <section id="projects" className="portfolio-section project-section">
      <div className="portfolio-container">
        <div className="section-heading split-heading">
          <div>
            <p className="section-kicker">05 / Projects</p>
            <h2>Selected <span>work.</span></h2>
          </div>
          <p>Production-minded builds with clear UX and maintainable architecture.</p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-row" key={project.title}>
              <div className="project-number">{project.number}</div>
              <div className="project-copy">
                <p>{project.category}</p>
                <h3>{project.title}</h3>
                <div className="tag-row">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="project-actions">
                <a href={`https://github.com/shahnwajalam10/${project.repository}`} target="_blank" rel="noreferrer" aria-label={`View ${project.title} source on GitHub`}><Github size={18} /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
