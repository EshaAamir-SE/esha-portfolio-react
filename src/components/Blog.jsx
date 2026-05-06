import { useState } from 'react'

const sidebar = [
  {
    tag: 'Social Media',
    title: 'From 0 to 1,279: What Actually Grows an Instagram Account',
    excerpt: 'Forget the growth hacks. Here is what two years of running brand accounts taught me about what audiences actually want.',
  },
  {
    tag: 'Event Marketing',
    title: "How We Got 10,000+ People to Register for a Student Tech Conference",
    excerpt: "The anatomy of NASCON'24's multi-channel campaign -- what worked, what didn't, and what I'd do differently.",
  },
  {
    tag: 'B2B Marketing',
    title: 'Translating Tech Jargon Into Business Value -- A Framework',
    excerpt: "Software companies lose deals not because their product is weak, but because their story is. Here is how to fix that.",
  },
]

export default function Blog() {
  const [open, setOpen] = useState(false)

  return (
    <section id="blog">
      <div className="section-label reveal">Insights</div>
      <h2 className="section-heading reveal">Thoughts on marketing,<br />tech &amp; <em>storytelling</em></h2>
      <div className="blog-layout reveal">

        {/* FEATURED */}
        <div className="blog-featured">
          <div className="blog-tag">Featured Article</div>
          <h3 className="blog-title">Why the Best Marketers of Tomorrow Will Think Like Engineers</h3>
          <p className="blog-excerpt">
            The most effective campaigns I have run were not born from inspiration alone - they were
            built like software: iterative, data-driven, and systematically optimized. Here is why
            technical literacy is the unfair advantage modern marketers cannot afford to ignore.
          </p>
          <div className="blog-author-row">
            <div className="blog-avatar">E</div>
            <div className="blog-author-info">
              <strong>Esha Aamir</strong>
              <small>Marketing Lead &middot; SE Student &middot; May 2025</small>
            </div>
            <button className="read-more" onClick={() => setOpen(o => !o)}>
              {open ? 'Close Article \u2191' : 'Read Full Article \u2192'}
            </button>
          </div>
        </div>

        {/* SIDEBAR */}
        <div className="blog-sidebar">
          {sidebar.map((p, i) => (
            <div key={i} className="sidebar-post">
              <div className="sidebar-post-tag">{p.tag}</div>
              <div className="sidebar-post-title">{p.title}</div>
              <div className="sidebar-post-excerpt">{p.excerpt}</div>
            </div>
          ))}
        </div>

        {/* FULL ARTICLE */}
        <div className={`blog-full-content${open ? ' open' : ''}`}>
          <div className="blog-tag">Featured Article &middot; Esha Aamir &middot; May 2025</div>
          <h2 style={{fontFamily:"'Cormorant Garamond',serif",fontSize:'2.2rem',fontWeight:300,margin:'1rem 0 .5rem',lineHeight:1.2}}>
            Why the Best Marketers of Tomorrow Will Think Like Engineers
          </h2>
          <p style={{fontFamily:"'Space Mono',monospace",fontSize:'.6rem',letterSpacing:'.12em',color:'var(--muted)',marginBottom:'2rem'}}>
            8 MIN READ &middot; MARKETING STRATEGY &middot; TECH INDUSTRY
          </p>
          <p>
            There is a persistent myth in the marketing world: that creativity and analytical thinking are opposites.
            I have spent the last two years running brand accounts, leading conference campaigns, and building marketing
            strategies for tech companies - and I can tell you with certainty that this myth is costing businesses real money.
          </p>
          <div className="highlight-box">
            "The marketers who will define the next decade are not just storytellers. They are architects who understand
            the systems behind the stories - and that changes everything."
          </div>
          <h3>The Gap That Nobody Talks About</h3>
          <p>
            Most marketing teams in tech companies face a quiet crisis: the people who understand the product cannot
            communicate it, and the people who can communicate it do not understand the product. The result? Campaigns
            built on surface-level buzzwords. Content that sounds impressive but means nothing.
          </p>
          <p>
            I saw this firsthand at Rubrixcode. My software engineering background meant I could sit in product meetings,
            understand what was actually being built, and then translate that into narratives that resonated with real
            business decision-makers. The result? 89.9% engagement rate and growth from 0 to 1,200+ followers.
          </p>
          <h3>Technical Literacy as a Marketing Superpower</h3>
          <p>
            When a marketer understands how a product works, three things change immediately. First, the messaging becomes
            precise. Instead of saying "AI-powered solutions," you can say "a model trained on your specific dataset that
            reduces processing time by 40%." Precision builds trust. Trust drives conversions.
          </p>
          <p>
            Second, you can anticipate objections before they arise. A marketer who knows the architecture can address
            technical questions in the content itself - turning a potential barrier into a trust signal.
          </p>
          <h3>What This Looks Like in Practice</h3>
          <p>
            For NASCON 24, I led a 360 degree campaign targeting tech students, professionals, and sponsors across social
            media, email, influencer outreach, and on-ground activations. The campaign drove 10,000+ registrations.
          </p>
          <div className="highlight-box">
            "Data is not the opposite of creativity. Data is the canvas. Creativity is what you paint on it.
            The best campaigns happen when you refuse to separate the two."
          </div>
          <h3>The Shift That is Already Happening</h3>
          <p>
            Product-led growth, developer marketing, technical content strategy - these are not niches anymore. They are
            the primary acquisition channels for the fastest-growing tech companies in the world. Companies are now hiring
            marketers who think systematically and build campaigns the way developers build features: with hypotheses,
            tests, and iteration cycles.
          </p>
          <p style={{fontStyle:'italic',color:'var(--muted)'}}>
            - Esha Aamir is a Marketing &amp; Creatives Lead and final-year Software Engineering student at FAST-NUCES, Islamabad.
          </p>
          <button className="close-blog" onClick={() => setOpen(false)}>&uarr; Close Article</button>
        </div>

      </div>
    </section>
  )
}

