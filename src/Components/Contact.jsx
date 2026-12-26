import { useState } from "react"
import { ArrowUpRight, Linkedin, Github, Send } from "lucide-react"

export default function Contact() {
  const [status, setStatus] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()
    const form = event.currentTarget
    const values = new FormData(form)
    const name = values.get("name")?.toString().trim()
    const email = values.get("email")?.toString().trim()
    const message = values.get("message")?.toString().trim()

    if (!name || !email || !message) {
      setStatus({
        type: "error",
        message: "Please complete every field without leaving it blank.",
      })
      return
    }

    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`)
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`)
    window.location.href = `mailto:shahnwajalam10@gmail.com?subject=${subject}&body=${body}`
    setStatus({
      type: "success",
      message: "Your email app should open with your message ready to send.",
    })
  }

  return (
    <section id="contact" className="portfolio-section contact-section">
      <div className="portfolio-container contact-grid">
        <div>
          <p className="section-kicker">07 / Contact</p>
          <h2>Let&apos;s build <span>something great.</span></h2>
          <p className="contact-copy">Have a project, role, or just want to talk about the web? My inbox is open.</p>
          <a className="contact-email" href="mailto:shahnwajalam10@gmail.com">shahnwajalam10@gmail.com <ArrowUpRight size={18} /></a>
        </div>

        <form onSubmit={handleSubmit} className="contact-form">
          <p className="contact-form-intro">Send a note directly to my inbox.</p>
          <label>
            <span>Name</span>
            <input name="name" autoComplete="name" required placeholder="Your name" onChange={() => setStatus(null)} />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" autoComplete="email" required placeholder="you@email.com" onChange={() => setStatus(null)} />
          </label>
          <label>
            <span>Message</span>
            <textarea name="message" required rows="5" placeholder="Tell me about your idea" onChange={() => setStatus(null)} />
          </label>
          <button type="submit"><Send size={16} /> Send message</button>
          {status && (
            <p className={`sent-note ${status.type === "error" ? "is-error" : ""}`} role={status.type === "error" ? "alert" : "status"}>
              {status.message}
            </p>
          )}
        </form>
      </div>
      <div className="contact-socials">
        <a href="https://github.com/shahnwajalam10" target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
        <a href="https://www.linkedin.com/in/shahnwaj-alam-b08415206/" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
      </div>
    </section>
  )
}
