import aboutImage from '../assets/about.svg'
import SectionHeading from '../components/SectionHeading.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

const timeline = [
  {
    year: '2015',
    title: 'A market stall',
    text: 'Chef Amara Okafor started cooking weekend jollof for neighbours at Balogun Market. The lines formed quickly.',
  },
  {
    year: '2018',
    title: 'Our first restaurant',
    text: 'We opened a 20-seat dining room on Adeola Odeku Street, with a menu built on family recipes.',
  },
  {
    year: '2022',
    title: 'A home on Marina Crescent',
    text: 'We moved to our current space and added private dining and outdoor seating.',
  },
  {
    year: '2026',
    title: 'Cooking masterclasses',
    text: 'We launched weekend classes and this website so more people can taste - and learn - our food.',
  },
]

const values = [
  {
    icon: '🎯',
    title: 'Our mission',
    text: 'To serve honest, delicious African food that brings people together around one table.',
  },
  {
    icon: '🌅',
    title: 'Our vision',
    text: "To become West Africa's most loved neighbourhood kitchen - a place where everyone feels at home.",
  },
  {
    icon: '🤝',
    title: 'Our values',
    text: 'Respect for tradition, freshness without shortcuts, kindness to every guest, and fair pay for our team.',
  },
]

export default function About() {
  usePageTitle('About')

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="eyebrow">Who we are</p>
          <h1>Our story</h1>
          <p>
            Savanna Kitchen began with one pot of jollof and a simple belief: good food should
            feel like coming home.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container about-grid">
          <div className="about-art">
            <img
              src={aboutImage}
              alt="Illustration of a cooking pot surrounded by fresh ingredients"
            />
          </div>
          <div>
            <h2>What we do</h2>
            <p>
              We are a restaurant, a gathering place and a small cooking school. Our kitchen
              serves modern African food - from smoky jollof and suya to grilled fish and cold
              hibiscus drinks - using ingredients sourced from local farmers and markets.
            </p>
            <p>
              Beyond the dining room, we cater events, host private celebrations and teach
              weekend masterclasses where anyone can learn the recipes behind our menu.
            </p>
            <ul className="check-list">
              <li>Dine-in, takeaway and event catering</li>
              <li>Weekend cooking masterclasses</li>
              <li>Private dining for celebrations</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <SectionHeading
            eyebrow="The journey"
            title="From a market stall to Marina Crescent"
          />
          <ol className="timeline">
            {timeline.map((item) => (
              <li className="timeline-item" key={item.year}>
                <span className="timeline-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="What guides us"
            title="Mission, vision & values"
          />
          <div className="value-grid">
            {values.map((value) => (
              <article className="value-card" key={value.title}>
                <span className="highlight-icon" aria-hidden="true">
                  {value.icon}
                </span>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
