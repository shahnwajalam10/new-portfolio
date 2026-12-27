import { useEffect, useState } from "react"

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [isExiting, setIsExiting] = useState(false)

  useEffect(() => {
    let value = 0
    let completionTimeout
    let exitTimeout
    const timer = window.setInterval(() => {
      value = Math.min(100, value + 5)
      setProgress(value)
      if (value === 100) {
        window.clearInterval(timer)
        exitTimeout = window.setTimeout(() => setIsExiting(true), 500)
        completionTimeout = window.setTimeout(onComplete, 1200)
      }
    }, 55)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(exitTimeout)
      window.clearTimeout(completionTimeout)
    }
  }, [onComplete])

  return (
    <div className={`loading-screen${isExiting ? " is-exiting" : ""}`}>
      <header className="loading-header">
        <span className="loading-brand">SA<span>.</span></span>
        <span className="loading-edition">Selected work / 2026</span>
      </header>

      <div className="loading-content">
        <p className="loading-kicker"><i /> Portfolio of Shahnwaj Alam</p>
        <h1 className="loading-mark" aria-label="Turning ideas into digital experiences">
          <span>TURNING IDEAS</span>
          <span>INTO <i>DIGITAL EXPERIENCES</i></span>
        </h1>
        <p className="loading-subtitle">Thoughtful design. Reliable code. Lasting impact.</p>
      </div>

      <div className="loading-progress">
        <div className="loading-meta">
          <span><i /> Preparing experience</span>
          <strong>{String(progress).padStart(3, "0")}<small>%</small></strong>
        </div>
        <div
          className="loading-track"
          role="progressbar"
          aria-label="Loading portfolio"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow={progress}
        >
          <i style={{ width: `${progress}%` }} />
        </div>
        <div className="loading-foot"><span>React / Full-stack / India</span><span>Please wait</span></div>
      </div>
    </div>
  )
}
