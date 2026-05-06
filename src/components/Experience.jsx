const jobs = [
  {
    period: 'Aug 2023 - Present', role: 'Marketing & Creatives Lead', org: <>Wanderlust, Islamabad &nbsp;|&nbsp; <a href="https://www.instagram.com/wanderlust.isb.pk/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>Instagram �-</a></>,
    points: ['Built a travel community brand from zero; 78.7K profile views in 30 days','Grew account to 1,279 followers with 97 posts including reels with 31.1K+ views','Managed partnerships with travel operators, hotels, and local businesses','Leveraged Instagram analytics to optimize content formats and posting timing'],
  },
  {
    period: 'Aug 2023 - Apr 2025', role: 'Marketing & Creatives Lead', org: <>Rubrixcode, Islamabad &nbsp;|&nbsp; <a href="https://www.instagram.com/rubrixcode/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>Instagram �-</a> &middot; <a href="https://www.linkedin.com/company/rubrixcode/" target="_blank" rel="noreferrer" style={{color: 'inherit', textDecoration: 'underline'}}>LinkedIn �-</a></>,
    points: ['Grew brand Instagram from 0 to 1,200+ followers with 89.9% engagement rate','Developed full visual identity and brand guidelines from scratch','Translated technical services into compelling B2B marketing narratives','Managed content calendar and tracking via Meta Business Suite'],
  },
  {
    period: '2024', role: 'Marketing Events Vice Chair', org: "NASCON'24, FAST-NUCES",
    points: ['Led 360° campaign driving 10,000+ event registrations','Executed social media, email, influencer & on-ground activations','Led a 15+ member cross-functional marketing team'],
  },
  {
    period: '2023', role: 'Marketing Lead', org: "NASCON'23, FAST-NUCES",
    points: ['Drove marketing for 5,000+ attendee national conference','Secured PKR 500K+ in sponsorships through B2B outreach','Built multi-channel awareness campaign from ground up'],
  },
  {
    period: '2023-2024', role: 'Marketing Head', org: 'Software Society, FAST-NUCES',
    points: ['Led promotions for events reaching 500+ students','Produced creative content aligned with society branding'],
  },
  {
    period: '2023-2024', role: 'Marketing Secretary', org: 'IEEE FAST-NUCES Chapter',
    points: ['Managed IEEE chapter social media presence across 1,000+ members','Created technical and event-based content for global chapter audience'],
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


