import { useEffect, useState } from "react"

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let value = 0
    let completionTimeout
    const timer = window.setInterval(() => {
      value = Math.min(100, value + 5)
      setProgress(value)
      if (value === 100) {
        window.clearInterval(timer)
        completionTimeout = window.setTimeout(onComplete, 300)
      }
    }, 35)
    return () => {
      window.clearInterval(timer)
      window.clearTimeout(completionTimeout)
    }
  }, [onComplete])

  return (
    <div className="loading-screen">
      <header className="loading-header">
        <span className="loading-brand">SA<span>.</span></span>
        <span className="loading-edition">Independent developer <i /> Portfolio / 2026</span>
      </header>

      <div className="loading-content">
        <p className="loading-kicker"><i /> A digital portfolio by Shahnawaz Alam</p>
        <div className="loading-title-row">
          <h1 className="loading-mark">SHAHNAWAZ<br />ALAM<span>.</span></h1>
          <p className="loading-note">Thoughtful design.<br />Purposeful engineering.</p>
        </div>
      </div>

      <div className="loading-progress">
        <div className="loading-meta">
          <span>Preparing your experience</span>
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
