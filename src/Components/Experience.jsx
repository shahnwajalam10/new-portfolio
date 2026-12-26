import { Briefcase, Calendar, MapPin } from "lucide-react"
export default function Experience() {
  const highlights = [
    "Built and maintained production-grade web applications used by internal teams.",
    "Designed scalable REST APIs and integrated them with modern React frontends.",
    "Improved frontend performance and code quality through refactoring.",
    "Collaborated with product, design, and backend teams in agile cycles.",
  ]
  const technologies = ["React", "Node.js", "TypeScript", "PostgreSQL", "MySQL"]

  return (
    <section id="experience" className="portfolio-section">
      <div className="portfolio-container">
        <div className="section-heading split-heading">
          <div>
            <p className="section-kicker">02 / Experience</p>
            <h2>Work <span>history.</span></h2>
          </div>
          <p>Hands-on experience shipping reliable products for real teams.</p>
        </div>

        <article className="experience-card">
          <aside>
            <div className="experience-number">01</div>
            <p className="experience-period"><Calendar size={15} /> Sep 2025 — Present</p>
            <h3>Masters' Union</h3>
            <p className="experience-location"><MapPin size={15} /> Gurgaon, Haryana, India</p>
          </aside>
          <div className="experience-main">
            <div className="role-label"><Briefcase size={17} aria-hidden="true" /> <h3>Associate Software Developer</h3></div>
            <ul aria-label="Role highlights">
              {highlights.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="experience-tech">
              <span className="experience-tech-label">Technologies</span>
              <div className="tag-row">{technologies.map((tech) => <span key={tech}>{tech}</span>)}</div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
