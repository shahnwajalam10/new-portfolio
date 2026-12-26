import { useEffect, useState } from "react"

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 })
  const [overContact, setOverContact] = useState(false)
  const [enabled] = useState(() => window.matchMedia("(pointer: fine)").matches)

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches
    if (!finePointer) return
    const move = (event) => {
      setPosition({ x: event.clientX, y: event.clientY })
      setOverContact(Boolean(event.target.closest?.(".contact-section")))
    }
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])

  if (!enabled) return null
  if (overContact) return null
  return <div className="custom-cursor" style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}><i /></div>
}
