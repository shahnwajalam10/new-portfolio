export default function Hero() {
  return (
    <>
      <style>{`
        .hero-root {
          --hero-lime: #CCFF00;
          --hero-ink: #F5F5F0;
          position: relative;
          isolation: isolate;
          display: flex;
          min-height: 100vh;
          min-height: 100svh;
          align-items: center;
          overflow: hidden;
          background:
            radial-gradient(ellipse at 85% 80%, rgba(204,255,0,0.045), transparent 36%),
            #080908;
          color: var(--hero-ink);
          font-family: 'Outfit', sans-serif;
        }
        .hero-content {
          width: min(100%, 1440px);
          margin: 0 auto;
          padding: 138px 64px 108px;
        }
        .hero-eyebrow {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0 0 30px;
          color: rgba(245,245,240,0.46);
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.15em;
          text-transform: uppercase;
        }
        .hero-eyebrow::before {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--hero-lime);
          box-shadow: 0 0 12px rgba(204,255,0,0.5);
          content: '';
        }
        .hero-headline {
          max-width: 1320px;
          margin: 0;
          color: rgba(245,245,240,0.53);
          font-size: clamp(46px, 6.4vw, 92px);
          font-weight: 400;
          letter-spacing: -0.065em;
          line-height: 1.08;
        }
        .hero-headline strong {
          color: var(--hero-ink);
          font-weight: 700;
        }
        .hero-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 28px;
          margin-top: 46px;
        }
        .hero-summary {
          max-width: 380px;
          margin: 0;
          color: rgba(245,245,240,0.45);
          font-size: 15px;
          line-height: 1.7;
        }
        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .hero-btn {
          display: inline-flex;
          min-height: 48px;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 0 21px;
          border: 1px solid transparent;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.09em;
          text-decoration: none;
          text-transform: uppercase;
          transition: transform 180ms ease, border-color 180ms ease, background 180ms ease;
        }
        .hero-btn:hover { transform: translateY(-2px); }
        .hero-btn:focus-visible {
          outline: 2px solid var(--hero-lime);
          outline-offset: 4px;
        }
        .hero-btn-primary {
          background: var(--hero-lime);
          color: #080908;
        }
        .hero-btn-primary:hover { background: #dcff58; }
        .hero-btn-secondary {
          border-color: rgba(245,245,240,0.2);
          color: var(--hero-ink);
        }
        .hero-btn-secondary:hover {
          border-color: rgba(204,255,0,0.55);
          background: rgba(204,255,0,0.06);
        }
        .hero-scroll-cue {
          position: absolute;
          bottom: 30px;
          left: 64px;
          display: flex;
          align-items: center;
          gap: 10px;
          color: rgba(245,245,240,0.35);
          font-size: 10px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
        }
        .hero-scroll-line {
          width: 34px;
          height: 1px;
          background: var(--hero-lime);
          opacity: 0.7;
        }
        @media (max-width: 768px) {
          .hero-content { padding: 126px 28px 104px; }
          .hero-headline { font-size: clamp(44px, 9.2vw, 68px); }
          .hero-bottom {
            align-items: flex-start;
            flex-direction: column;
            gap: 24px;
            margin-top: 32px;
          }
          .hero-summary { font-size: 14px; }
          .hero-scroll-cue { left: 28px; }
        }
        @media (max-width: 420px) {
          .hero-content { padding: 112px 20px 94px; }
          .hero-eyebrow { margin-bottom: 22px; font-size: 10px; }
          .hero-headline { font-size: clamp(39px, 10.2vw, 48px); }
          .hero-bottom { margin-top: 26px; }
          .hero-ctas { width: 100%; }
          .hero-btn { min-height: 45px; padding: 0 15px; font-size: 10px; }
          .hero-scroll-cue { left: 20px; }
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-root *, .hero-root *::before, .hero-root *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      <section className="hero-root" aria-labelledby="hero-title">
        <div className="hero-content">
          <p className="hero-eyebrow">Shahnawaz Alam · Full-stack developer</p>
          <h1 className="hero-headline" id="hero-title">
            I turn complex challenges into useful digital products with{' '}
            <strong>reliable code and thoughtful design.</strong>
          </h1>

          <div className="hero-bottom">
            <p className="hero-summary">
              Focused on making useful, reliable products for the modern web.
              Open to opportunities and interesting collaborations.
            </p>
            <div className="hero-ctas">
              <a className="hero-btn hero-btn-primary" href="/shahnwaj_alam_resume.pdf" target="_blank" rel="noreferrer">
                Get resume <span aria-hidden="true">↗</span>
              </a>
              <a className="hero-btn hero-btn-secondary" href="#projects">
                View my work <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>

        <div className="hero-scroll-cue" aria-hidden="true">
          <span className="hero-scroll-line" />
          <span>Scroll to explore</span>
        </div>
      </section>
    </>
  )
}
