import { Award, CheckCircle2, GraduationCap } from "lucide-react"
const education = [
  { period: "2020 — 2024", degree: "B.Tech in Computer Science & Engineering", place: "Quantum University, Roorkee", detail: "GPA 7.41 / 10" },
  { period: "2024 — 2025", degree: "Software Developer Trainee", place: "Masai School", detail: "1200+ coding hours" },
]

const certifications = [
  "Cybersecurity Awareness — Quick Heal",
  "Database Foundations — Oracle Academy",
  "Full Stack Web Development — Masai School",
  "React Advanced Concepts — Udemy",
  "AWS Cloud Practitioner — Coursera",
]

export default function Education() {
  return (
    <section id="education" className="portfolio-section">
      <div className="portfolio-container">
        <div className="section-heading">
          <p className="section-kicker">04 / Education</p>
          <h2>Learning <span>by building.</span></h2>
        </div>

        <div className="education-grid">
          <div>
            <div className="subsection-label"><GraduationCap size={18} /> Academic journey</div>
            {education.map((item, index) => (
              <article className="education-card" key={item.degree}>
                <span className="education-index">0{index + 1}</span>
                <p className="education-period">{item.period}</p>
                <h3>{item.degree}</h3>
                <p>{item.place}</p>
                <strong>{item.detail}</strong>
              </article>
            ))}
          </div>

          <div>
            <div className="subsection-label"><Award size={18} /> Certifications</div>
            <div className="cert-list">
              {certifications.map((cert, index) => (
                <div key={cert}>
                  <CheckCircle2 size={16} />
                  <span>{cert}</span>
                  <small>0{index + 1}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
