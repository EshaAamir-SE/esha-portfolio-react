import { useState, useEffect, useCallback } from 'react'

const ExpandIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" strokeWidth="2">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
)

const workItems = [
  { category: 'analytics', title: 'LinkedIn Follower Highlights',  label: 'Analytics',    img: '/images/media_1787812317088.jpg' },
  { category: 'analytics', title: 'Search & Visitor Growth',       label: 'Analytics',    img: '/images/media_1787812317092.jpg' },
  { category: 'analytics', title: 'Multi-Channel Views (2.1M+)',   label: 'Analytics',    img: '/images/media_1787812317093.jpg' },
  { category: 'analytics', title: 'Monthly Growth Report',         label: 'Analytics',    img: '/images/media_1787812317095.jpg' },
  { category: 'analytics', title: 'Professional Dashboard Stats',  label: 'Analytics',    img: '/images/media_1787812317098.jpg' },
  { category: 'social',    title: 'Social Media Strategy',         label: 'Social Media', img: '/images/WhatsApp Image 2026-05-07 at 1.05.37 AM.jpeg' },
  { category: 'brand',     title: 'Brand Visual Identity',         label: 'Branding',     img: '/images/WhatsApp Image 2026-05-07 at 1.05.38 AM (1).jpeg' },
  { category: 'creative',  title: 'Campaign Creative',             label: 'Creative',     img: '/images/WhatsApp Image 2026-05-07 at 1.05.38 AM (2).jpeg' },
  { category: 'creative',  title: 'Creative Direction',            label: 'Creative',     img: '/images/WhatsApp Image 2026-05-07 at 1.05.38 AM.jpeg' },
  { category: 'social',    title: 'Content Creation',              label: 'Social Media', img: '/images/WhatsApp Image 2026-05-07 at 1.05.39 AM (1).jpeg' },
  { category: 'brand',     title: 'Brand Storytelling',            label: 'Branding',     img: '/images/WhatsApp Image 2026-05-07 at 1.05.39 AM (2).jpeg' },
  { category: 'creative',  title: 'Event Campaign - NASCON',       label: 'Creative',     img: '/images/WhatsApp Image 2026-05-07 at 1.05.39 AM.jpeg' },
  { category: 'creative',  title: 'Visual Design Output',          label: 'Creative',     img: '/images/WhatsApp Image 2026-05-07 at 1.05.40 AM (1).jpeg' },
  { category: 'social',    title: 'Wanderlust ISB - Reels & Posts',label: 'Social Media', img: '/images/WhatsApp Image 2026-05-07 at 1.05.40 AM (2).jpeg', link: 'https://www.instagram.com/wanderlust.isb.pk/' },
  { category: 'brand',     title: 'Rubrixcode Brand Growth',       label: 'Branding',     img: '/images/WhatsApp Image 2026-05-07 at 1.05.40 AM.jpeg', link: 'https://www.instagram.com/rubrixcode/' },
]

const filters = [
  { key: 'all', label: 'All Work' },
  { key: 'analytics', label: 'Analytics' },
  { key: 'social', label: 'Social Media' },
  { key: 'brand', label: 'Branding' },
  { key: 'creative', label: 'Creative' },
]

export default function Work() {
  const [active, setActive] = useState('all')
  const [lbOpen, setLbOpen] = useState(false)
  const [lbIdx, setLbIdx] = useState(0)

  const visible = active === 'all' ? workItems : workItems.filter(w => w.category === active)

  const openLb = (i) => { setLbIdx(i); setLbOpen(true); document.body.style.overflow = 'hidden' }
  const closeLb = useCallback(() => { setLbOpen(false); document.body.style.overflow = '' }, [])
  const nav = useCallback((dir) => setLbIdx(i => (i + dir + visible.length) % visible.length), [visible.length])

  useEffect(() => {
    const handler = e => {
      if (!lbOpen) return
      if (e.key === 'ArrowRight') nav(1)
      if (e.key === 'ArrowLeft') nav(-1)
      if (e.key === 'Escape') closeLb()
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [lbOpen, nav, closeLb])

  return (
    <>
      <section id="work">
        <div className="section-label reveal">Creative Work</div>
        <h2 className="section-heading reveal">A showcase of <em>real campaigns</em><br />&amp; creative outputs</h2>

        <div className="work-filters reveal">
          {filters.map(f => (
            <button key={f.key} className={`filter-btn${active === f.key ? ' active' : ''}`} onClick={() => setActive(f.key)}>
              {f.label}
            </button>
          ))}
        </div>

        <div className="work-grid reveal">
          {workItems.map((item, i) => (
            <div
              key={i}
              className={`work-item${active !== 'all' && item.category !== active ? ' hidden' : ''}`}
              onClick={() => {
                if (item.link) {
                  window.open(item.link, '_blank', 'noreferrer')
                } else {
                  const vi = visible.indexOf(item);
                  if (vi >= 0) openLb(vi)
                }
              }}
            >
              <img src={item.img} alt={item.title} loading="lazy" />
              <div className="work-overlay">
                <div className="work-overlay-expand"><ExpandIcon /></div>
                <div className="work-overlay-label">{item.label}</div>
                <div className="work-overlay-title">{item.title}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LIGHTBOX */}
      <div id="lightbox" className={lbOpen ? 'open' : ''} onClick={e => e.target === e.currentTarget && closeLb()}>
        <button className="lb-close" onClick={closeLb}>✕&nbsp; Close</button>
        <button className="lb-nav" id="lb-prev" onClick={() => nav(-1)} aria-label="Previous">&#8592;</button>
        <div className="lb-inner">
          {lbOpen && visible[lbIdx] && (
            <>
              <img id="lb-img" src={visible[lbIdx].img} alt={visible[lbIdx].title} />
              <div className="lb-caption">
                <div className="lb-caption-label">{visible[lbIdx].label}</div>
                <div className="lb-caption-title">{visible[lbIdx].title}</div>
              </div>
            </>
          )}
        </div>
        <button className="lb-nav" id="lb-next" onClick={() => nav(1)} aria-label="Next">&#8594;</button>
        <div className="lb-counter">{lbOpen ? `${lbIdx + 1} / ${visible.length}` : ''}</div>
      </div>
    </>
  )
}


