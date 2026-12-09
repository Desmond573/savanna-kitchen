import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">Savanna Kitchen</p>
          <p>Modern African cooking, served with warmth in the heart of Lagos.</p>
        </div>

        <div>
          <h3>Explore</h3>
          <ul className="footer-links">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About us</Link>
            </li>
            <li>
              <Link to="/menu">Our menu</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        <div>
          <h3>Visit us</h3>
          <address>12 Marina Crescent, Victoria Island, Lagos</address>
          <p>
            <a href="tel:+2348012345678">+234 801 234 5678</a>
          </p>
          <p>
            <a href="mailto:hello@savannakitchen.example">hello@savannakitchen.example</a>
          </p>
        </div>

        <div>
          <h3>Opening hours</h3>
          <p>
            Mon – Sat: 11:00 – 22:00
            <br />
            Sun: 12:00 – 21:00
          </p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {new Date().getFullYear()} Savanna Kitchen. All rights reserved.</p>
        <p className="footer-note">Demo project - contact details are sample data.</p>
      </div>
    </footer>
  )
}
