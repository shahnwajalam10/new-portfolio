import { useEffect, useState } from "react"
import { Menu, X } from "lucide-react"
import { Link, useLocation } from "react-router-dom"

const navItems = ["About", "Experience", "Skill", "Project", "Education", "Contact"]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
  }, [location.pathname])

  return (
    <nav
      className={`site-nav ${scrolled ? "is-scrolled" : ""}`}
      aria-label="Main navigation"
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false)
      }}
    >
      <Link className="nav-logo" to="/">
        <span>SHAHNAWAZ</span><strong>ALAM</strong><i>.</i>
      </Link>
      <div className="nav-links">
        {navItems.map((item) => {
          const active = location.pathname === `/${item.toLowerCase()}`
          return <Link className={active ? "active" : ""} aria-current={active ? "page" : undefined} key={item} to={`/${item.toLowerCase()}`}>{item}</Link>
        })}
      </div>
      <button className="nav-menu-button" type="button" onClick={() => setOpen((value) => !value)} aria-label="Toggle navigation" aria-expanded={open} aria-controls={open ? "mobile-navigation" : undefined}>
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <div className="nav-mobile" id="mobile-navigation">
          {navItems.map((item) => {
            const active = location.pathname === `/${item.toLowerCase()}`
            return <Link onClick={() => setOpen(false)} aria-current={active ? "page" : undefined} key={item} to={`/${item.toLowerCase()}`}>{item}</Link>
          })}
        </div>
      )}
    </nav>
  )
}
