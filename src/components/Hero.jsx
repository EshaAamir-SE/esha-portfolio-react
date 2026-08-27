import { useEffect, useRef } from 'react'

const stats = [
  { num: '3.4M+', label: 'Social Views', desc: 'Combined reach across channels in <2 mos' },
  { num: '5,000+', label: 'LinkedIn Followers', desc: '82% organic growth in 30 days' },
  { num: '1,000+', label: 'Qualified Leads', desc: 'Via enrolment campaigns' },
  { num: '507.4K', label: 'Profile Views', desc: 'In 30 days on Wanderlust ISB' },
]

export default function Hero() {
  const cardsRef = useRef([])

  useEffect(() => {
    cardsRef.current.forEach((card, i) => {
      if (!card) return
      card.style.opacity = '0'
      card.style.transform = 'translateY(20px)'
      card.style.transition = `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s, background 0.3s`
      setTimeout(() => { card.style.opacity = '1'; card.style.transform = 'translateY(0)' }, 400 + i * 150)
    })
  }, [])

  return (
    <section className="hero" id="home">
      <div className="hero-graphics">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
      </div>
      <div className="hero-bg-text">EA</div>
      <div className="hero-left">
        <div className="hero-eyebrow">Marketing Manager &amp; Creatives Lead</div>
        <h1 className="hero-name">Esha<br /><em>Aamir</em></h1>
        <p className="hero-title">Where Tech Literacy Meets Brand Storytelling</p>
        <p className="hero-desc">
          Marketing professional with a software engineering background, positioned to bridge the gap between technical products and the audiences they serve. Currently leading multi-channel social strategy delivering 3.4M+ views, 5,000+ LinkedIn followers, and campaigns contributing 1,000+ qualified leads.
        </p>
        <div className="hero-ctas">
          <a href="#contact" className="btn-primary">Let's Work Together</a>
          <a href="#experience" className="btn-secondary">See My Work</a>
        </div>
      </div>
      <div className="hero-right">
        <div className="hero-top-graphic">
          <div className="spinning-badge">
            <svg viewBox="0 0 100 100" width="240" height="240">
              <defs>
                <path id="textCircle" d="M 50, 50 m -35, 0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0" />
              </defs>
              <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(201,168,76,.3)" strokeWidth="0.5" strokeDasharray="3 3" />
              <circle cx="50" cy="50" r="26" fill="none" stroke="rgba(201,168,76,.15)" strokeWidth="0.5" />
              <text fontSize="8.5" fill="var(--muted)" letterSpacing="2" fontFamily="'Space Mono', monospace" textTransform="uppercase">
                <textPath href="#textCircle" startOffset="0%">STRATEGY &bull; CREATIVE &bull; GROWTH &bull; DATA &bull; </textPath>
              </text>
              <path d="M 50 32 L 51.5 48.5 L 68 50 L 51.5 51.5 L 50 68 L 48.5 51.5 L 32 50 L 48.5 48.5 Z" fill="var(--gold)" />
            </svg>
          </div>
        </div>
        <div className="hero-stats-grid">
          {stats.map((s, i) => (
            <div key={i} className="stat-card" ref={el => cardsRef.current[i] = el}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
              <div className="stat-desc">{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
      <div className="scroll-hint">Scroll to explore</div>
    </section>
  )
}


