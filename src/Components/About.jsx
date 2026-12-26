import { Download, MapPin, Mail } from "lucide-react"
const skillGroups = [
  ["Frontend", ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind"]],
  ["Backend", ["Node.js", "Express", "REST APIs", "GraphQL", "JWT"]],
  ["Database", ["PostgreSQL", "MongoDB", "MySQL", "Redis", "Prisma"]],
  ["Tools", ["Git", "Docker", "AWS", "CI/CD", "Vite"]],
]

export default function About() {
  return (
    <section id="about" className="portfolio-section">
      <div className="portfolio-container">
        <div className="section-heading">
          <p className="section-kicker">01 / About</p>
          <h2>Building ideas into <span>digital products.</span></h2>
        </div>

        <div className="about-grid">
          <div className="profile-panel">
            <div className="profile-index">SA / 01</div>
            <img src="/profile_pic.png" alt="Shahnwaj Alam" />
            <div className="profile-status"><i /> Available for work</div>
          </div>

          <div className="about-copy">
            <p className="about-lead">
              I am a full-stack developer focused on creating <strong>fast, thoughtful</strong> experiences where strong engineering meets expressive design.
            </p>
            <div className="about-meta">
              <span><MapPin size={15} /> Bengaluru, India</span>
              <a href="mailto:shahnwajalam10@gmail.com"><Mail size={15} /> shahnwajalam10@gmail.com</a>
            </div>
            <a className="lime-button" href="/shahnwaj_alam_resume.pdf" target="_blank" rel="noreferrer">
              <Download size={17} /> Download resume
            </a>
          </div>
        </div>

        <div className="skill-index">
          {skillGroups.map(([name, skills]) => (
            <div className="skill-index-row" key={name}>
              <h3>{name}</h3>
              <div>{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
