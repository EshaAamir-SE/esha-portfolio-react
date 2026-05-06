const certs = [
  {
    type: 'Certificate of Achievement', title: "NaSCon'23 Active Contribution",
    org: 'FAST National University, Islamabad', date: 'March 17-19, 2023',
    icon: <path d="M12 15l-8 4 2-9L2 7l9-1 1-9 1 9 9 1-4 3 2 9z" />,
  },
  {
    type: 'Certificate of Participation', title: "NaSCon'24 Participation",
    org: 'National University of Computer & Emerging Sciences, Islamabad', date: 'March 1-3, 2024',
    icon: <><circle cx="12" cy="12" r="10" /><path d="M12 8v4l3 3" /></>,
  },
  {
    type: 'Certificate of Appreciation', title: 'Fast Software Engineering Society Member',
    org: 'FAST Software Engineering Society (FSES)', date: '2023-24 Tenure',
    icon: <><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" /></>,
  },
  {
    type: 'Campaign Results - Verified', title: "NASCON'24 - 10,000+ Registrations",
    org: "FAST-NUCES, Islamabad - Marketing Events Vice Chair", date: '2024',
    icon: <><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 00-3-3.87" /><path d="M16 3.13a4 4 0 010 7.75" /></>,
  },
  {
    type: 'Analytics Screenshot - Verified', title: 'Wanderlust ISB: 78.7K Views / 30 Days',
    org: <>Instagram Professional Dashboard - April-May 2025<br/><a href="https://www.instagram.com/wanderlust.isb.pk/" target="_blank" rel="noreferrer" style={{color: 'var(--gold)', textDecoration: 'none', marginTop: '0.5rem', display: 'inline-block'}}>View Wanderlust Instagram �-</a></>, date: 'Verified via Meta Business Suite',
    icon: <><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18M9 21V9" /></>,
  },
  {
    type: 'Brand Results - Verified', title: 'Rubrixcode: 89.9% Engagement Rate',
    org: <>From 0 to 1,200+ followers - B2B Tech Brand<br/><a href="https://www.instagram.com/rubrixcode/" target="_blank" rel="noreferrer" style={{color: 'var(--gold)', textDecoration: 'none', marginTop: '0.5rem', display: 'inline-block'}}>Rubrixcode Instagram �-</a> &nbsp;|&nbsp; <a href="https://www.linkedin.com/company/rubrixcode/" target="_blank" rel="noreferrer" style={{color: 'var(--gold)', textDecoration: 'none'}}>LinkedIn �-</a></>, date: 'Aug 2023 - Apr 2025',
    icon: <path d="M22 12h-4l-3 9L9 3l-3 9H2" />,
  },
]

export default function Certificates() {
  return (
    <section id="certificates">
      <div className="section-label reveal">Credentials</div>
      <h2 className="section-heading reveal">Recognition &amp;<br /><em>achievements</em></h2>
      <div className="cert-grid reveal">
        {certs.map((c, i) => (
          <div key={i} className="cert-card">
            <div className="cert-badge" />
            <div className="cert-icon">
              <svg viewBox="0 0 24 24">{c.icon}</svg>
            </div>
            <div className="cert-type">{c.type}</div>
            <div className="cert-title">{c.title}</div>
            <div className="cert-org">{c.org}</div>
            <div className="cert-date">{c.date}</div>
          </div>
        ))}
      </div>
    </section>
  )
}


