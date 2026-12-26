const groups = [
  { name: "Frontend", skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "Redux"] },
  { name: "Backend", skills: ["Node.js", "Express", "REST APIs", "GraphQL", "JWT", "Socket.io"] },
  { name: "Database", skills: ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma"] },
  { name: "DevOps & Tools", skills: ["Git", "Docker", "AWS", "CI/CD", "Jest", "Vite", "Linux"] },
]

export default function Skill() {
  return (
    <section id="skill" className="portfolio-section">
      <div className="portfolio-container">
        <div className="section-heading split-heading">
          <div>
            <p className="section-kicker">03 / Capabilities</p>
            <h2>Tech <span>stack.</span></h2>
          </div>
          <div className="status-pill"><i /> Stack ready</div>
        </div>

        <div className="capability-grid">
          {groups.map(({ name, skills }, index) => (
            <article className="capability-card" key={name}>
              <div className="capability-head">
                <span>0{index + 1}</span>
                <span aria-hidden="true">✦</span>
              </div>
              <h3>{name}</h3>
              <div className="tag-row">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
