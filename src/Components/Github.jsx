import { ArrowUpRight, GitFork, Star } from "lucide-react"
const repos = [
  { name: "Employee-Management-System", language: "JavaScript", stars: 4, forks: 2 },
  { name: "Candidate-Referral-Platform", language: "TypeScript", stars: 3, forks: 1 },
  { name: "Modern-React-Design-System", language: "CSS", stars: 5, forks: 2 },
]

export default function Github() {
  return (
    <section id="github" className="portfolio-section">
      <div className="portfolio-container">
        <div className="section-heading split-heading">
          <div>
            <p className="section-kicker">06 / Open source</p>
            <h2>GitHub <span>activity.</span></h2>
          </div>
          <a className="outline-button" href="https://github.com/shahnwajalam10" target="_blank" rel="noreferrer">
            View GitHub <ArrowUpRight size={16} />
          </a>
        </div>

        <div className="repo-list">
          {repos.map((repo, index) => (
            <a className="repo-row" href={`https://github.com/shahnwajalam10/${repo.name}`} target="_blank" rel="noreferrer" key={repo.name}>
              <span className="repo-index">0{index + 1}</span>
              <h3>{repo.name}</h3>
              <span className="repo-language"><i /> {repo.language}</span>
              <span className="repo-stat"><Star size={14} /> {repo.stars}</span>
              <span className="repo-stat"><GitFork size={14} /> {repo.forks}</span>
              <ArrowUpRight className="repo-arrow" size={18} />
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
