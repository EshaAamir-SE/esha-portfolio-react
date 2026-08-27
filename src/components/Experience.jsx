const jobs = [
  {
    period: 'Jul 2026 - Present', role: 'Marketing Manager', org: <>Edversity, Islamabad &nbsp;|&nbsp; <a href="https://www.youtube.com/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>YouTube ↗</a> &middot; <a href="https://x.com/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>X ↗</a></>,
    points: ['Own end-to-end social strategy across LinkedIn, Instagram, Facebook, X, TikTok, and YouTube, scaling combined reach past 3.4M views in under two months, with 94.3% of views from non-followers.','Scaled LinkedIn to 5,018 followers, adding 364 in 30 days for an 82% jump achieved entirely organically with zero paid spend, alongside 3,173 page views (+33.2%) and 1,197 unique visitors (+35.6%).','Grew Facebook engagement 96% week-over-week (1,924 interactions) and added +1,102 net Instagram followers in 60 days through a Reels-led format mix informed by platform analytics.','Designed ad creatives for enrolment campaigns contributing 1,000+ qualified leads, and hosted live demo sessions to convert awareness into enrolment intent.','Directed the creative and content design team on brand-consistent templates and a unified visual system; working knowledge of GoHighLevel for lead tracking and follow-up automation.'],
  },
  {
    period: 'Aug 2023 - Present', role: 'Marketing & Creatives Lead', org: <>Wanderlust, Islamabad &nbsp;|&nbsp; <a href="https://www.instagram.com/wanderlust.isb.pk/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>Instagram ↗</a></>,
    points: ['Built and scaled a travel community brand from scratch; achieved 507.4K+ profile views in 30 days and grew to 1,350+ followers.','Produced 107 posts and reels totalling 657K+ views; managed partnerships with travel operators, hotels, and local businesses, optimising formats and posting times against Instagram analytics.'],
  },
  {
    period: 'Aug 2023 - Apr 2025', role: 'Marketing & Creatives Lead', org: <>Rubrixcode, Islamabad &nbsp;|&nbsp; <a href="https://www.instagram.com/rubrixcode/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>Instagram ↗</a> &middot; <a href="https://www.linkedin.com/company/rubrixcode/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>LinkedIn ↗</a></>,
    points: ['Grew brand Instagram from 0 to 1,200+ followers, achieving an 89.9% engagement rate and an 88.8% increase in post interactions.','Developed full visual identity and brand guidelines; translated technical B2B services into compelling marketing narratives across tech insights, service promotions, and thought leadership content.','Managed the content calendar and performance tracking using Meta Business Suite and Instagram Insights.'],
  },
  {
    period: '2024', role: 'Marketing Events Vice Chair', org: "NASCON'24, FAST-NUCES",
    points: ['Led a 360-degree campaign for a 10,000+ attendee tech event, driving 10,000+ registrations across social, email, influencer, and on-ground activations; managed a 15+ member team.'],
  },
  {
    period: '2023', role: 'Marketing Lead', org: "NASCON'23, FAST-NUCES",
    points: ['Drove marketing for a 5,000+ attendee conference; secured PKR 500K+ in sponsorships via B2B outreach.'],
  },
  {
    period: '2023-2024', role: 'Marketing Head', org: 'Software Society, FAST-NUCES',
    points: ['Led promotions for events reaching 500+ students; managed IEEE chapter social presence across 1,000+ members.'],
  },
]

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-label reveal">Experience</div>
      <h2 className="section-heading reveal">A track record<br />of <em>results</em></h2>
      <div className="exp-grid reveal">
        {jobs.map((j, i) => (
          <div key={i} className="exp-card">
            <div className="exp-period">{j.period}</div>
            <div className="exp-role">{j.role}</div>
            <div className="exp-org">{j.org}</div>
            <ul className="exp-points">
              {j.points.map((p, k) => <li key={k}>{p}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}


