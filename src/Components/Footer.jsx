import { ArrowUp, Github, Linkedin } from "lucide-react"
import { Link } from "react-router-dom"

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" })

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Link className="footer-logo" to="/" onClick={scrollTop}><span>SHAHNAWAZ</span><strong>ALAM</strong></Link>
        <nav className="footer-links" aria-label="Footer navigation">
          {["About", "Experience", "Skill", "Project", "Education", "Contact"].map((item) => (
            <Link key={item} to={`/${item.toLowerCase()}`} onClick={scrollTop}>{item}</Link>
          ))}
        </nav>
        <div className="footer-social">
          <a href="https://github.com/shahnwajalam10" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
          <a href="https://www.linkedin.com/in/shahnwaj-alam-b08415206/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
          <button type="button" onClick={scrollTop} aria-label="Back to top"><ArrowUp size={17} /></button>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Shahnwaj Alam</span>
        <span>Designed & built with intent</span>
      </div>
    </footer>
  )
}
