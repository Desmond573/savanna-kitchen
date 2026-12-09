import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { useCart } from '../context/CartContext'

const navLinks = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/menu', label: 'Menu' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { totalCount } = useCart()
  const location = useLocation()

  // Close the mobile menu whenever the route changes.
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <Link to="/" className="brand" aria-label="Savanna Kitchen home">
          <span className="brand-mark" aria-hidden="true">
            🌿
          </span>
          <span className="brand-text">
            Savanna<strong>Kitchen</strong>
          </span>
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="primary-nav"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="primary-nav" className={`primary-nav${open ? ' open' : ''}`} aria-label="Main navigation">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
            >
              {link.label}
            </NavLink>
          ))}
          <Link to="/menu" className="cart-link" aria-label={`Your order: ${totalCount} item${totalCount === 1 ? '' : 's'}`}>
            <span aria-hidden="true">🛒</span>
            <span>Order</span>
            <span className="cart-count" aria-hidden="true">
              {totalCount}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  )
}
