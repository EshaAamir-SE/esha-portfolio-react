const skills = [
  'Brand Development','Digital Campaigns','Instagram & LinkedIn','Content Strategy',
  'Canva & Adobe Suite','Meta Business Suite','Event Marketing','B2B Copywriting',
  'Google Analytics','Sponsorship Acquisition','Visual Storytelling','Technical Content',
]

export default function About() {
  return (
    <section id="about">
      <div className="reveal">
        <div className="section-label">About Me</div>
        <h2 className="section-heading">Bridging the gap<br />between <em>tech</em> &amp; audiences</h2>
        <p className="about-text">
          I'm a final-year Software Engineering student at FAST-NUCES with a rare double edge - I
          understand how systems are built, and I know how to make people fall in love with them.
          My campaigns don't just look good; they're engineered to perform.
        </p>
        <div className="about-quote">
          "Marketing without technical understanding is like building a bridge with no foundation - it looks fine until it falls."
        </div>
        <p className="about-text">
          From scaling brand accounts to 1,200+ followers from scratch, to leading 360° marketing
          campaigns for 10,000-attendee tech conferences - I bring data-driven creativity and
          cross-functional fluency to every project.
        </p>
      </div>
      <div className="reveal">
        <div className="section-label">Core Competencies</div>
        <div className="skills-grid">
          {skills.map(s => <div key={s} className="skill-tag">{s}</div>)}
        </div>
      </div>
    </section>
  )
}

