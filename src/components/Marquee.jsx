const items = [
  "NASCON'24 Marketing Campaign","Rubrixcode Brand Growth","Wanderlust ISB 78.7K Views",
  "NASCON'23 PKR 500K+ Sponsorships","IEEE FAST Social Strategy","Software Society Promotions",
  "NASCON'24 Marketing Campaign","Rubrixcode Brand Growth","Wanderlust ISB 78.7K Views",
  "NASCON'23 PKR 500K+ Sponsorships","IEEE FAST Social Strategy","Software Society Promotions",
]

export default function Marquee() {
  return (
    <div className="projects-marquee">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span key={i} className="marquee-item"><span>✦</span> {item}</span>
        ))}
      </div>
    </div>
  )
}

