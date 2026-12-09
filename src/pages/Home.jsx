import { Link } from 'react-router-dom'
import heroImage from '../assets/hero.svg'
import DishCard from '../components/DishCard.jsx'
import FaqAccordion from '../components/FaqAccordion.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import dishes from '../data/dishes.js'
import usePageTitle from '../hooks/usePageTitle.js'

const highlights = [
  {
    icon: '🌱',
    title: 'Farm-fresh ingredients',
    text: 'We shop the local markets every morning, so what reaches your plate is always in season and full of flavour.',
  },
  {
    icon: '🍲',
    title: 'Family recipes',
    text: 'Our dishes are built on recipes passed down through generations, cooked slowly and seasoned with care.',
  },
  {
    icon: '💛',
    title: 'Warm service',
    text: 'Whether it is your first visit or your fiftieth, you are greeted like an old friend and fed like family.',
  },
]

const faqs = [
  {
    question: 'Do I need a reservation?',
    answer:
      'Walk-ins are always welcome, but we recommend booking a table for groups of four or more, especially at weekends. You can reach us through the contact page.',
  },
  {
    question: 'Do you cater events?',
    answer:
      'Yes - we cater weddings, office lunches and private parties. Tell us the date and number of guests through the contact form and we will send a quote.',
  },
  {
    question: 'Are there vegetarian options?',
    answer:
      'Several - including our coconut fried rice and a rotating vegetable stew. Filter the menu by "Mains" or ask our team and we will guide you.',
  },
  {
    question: 'Can I order for delivery?',
    answer:
      'This website includes a demo ordering feature: add dishes to your order and check out from the menu page. A real delivery integration would follow in production.',
  },
]

export default function Home() {
  usePageTitle('Home')
  const featured = dishes.filter((dish) => dish.popular).slice(0, 3)

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Modern African kitchen · Lagos</p>
            <h1 className="hero-title">
              Savanna <span>Kitchen</span>
            </h1>
            <p className="hero-tagline">Bold flavours. Warm welcome.</p>
            <p className="hero-lead">
              Welcome to Savanna Kitchen! We are a family-run restaurant serving modern African
              food in the heart of Lagos - jollof cooked over open fire, suya spiced to order, and
              drinks that cool the heat. Come hungry, leave happy.
            </p>
            <div className="hero-actions">
              <Link to="/menu" className="btn btn-primary">
                Explore the menu
              </Link>
              <Link to="/contact" className="btn btn-ghost">
                Book a table
              </Link>
            </div>
            <dl className="hero-stats">
              <div>
                <dt>Years cooking</dt>
                <dd>10+</dd>
              </div>
              <div>
                <dt>Dishes served</dt>
                <dd>40+</dd>
              </div>
              <div>
                <dt>Guest rating</dt>
                <dd>4.9★</dd>
              </div>
            </dl>
          </div>

          <div className="hero-art">
            <img src={heroImage} alt="Illustration of a bowl of jollof rice with plantain and herbs" />
            <p className="hero-badge">
              <span aria-hidden="true">🔥</span> Cooked fresh, served daily
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Why Savanna"
            title="More than a meal"
            description="A neighbourhood kitchen with big-city polish - here is what we bring to the table."
          />
          <div className="highlight-grid">
            {highlights.map((item) => (
              <article className="highlight-card" key={item.title}>
                <span className="highlight-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-head-row">
            <SectionHeading
              eyebrow="From the kitchen"
              title="Guest favourites"
              description="Three plates our regulars keep coming back for."
            />
            <Link to="/menu" className="text-link">
              View full menu →
            </Link>
          </div>
          <div className="dish-grid">
            {featured.map((dish) => (
              <DishCard key={dish.id} dish={dish} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            align="center"
            eyebrow="Good to know"
            title="Frequently asked questions"
          />
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="cta-band">
            <h2>Hungry yet?</h2>
            <p>Stop by for lunch, book a table for dinner, or just say hello.</p>
            <div className="hero-actions cta-actions">
              <Link to="/menu" className="btn btn-light">
                See the menu
              </Link>
              <Link to="/contact" className="btn btn-outline-light">
                Contact us
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
