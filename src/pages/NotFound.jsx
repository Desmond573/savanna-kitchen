import { Link } from 'react-router-dom'
import usePageTitle from '../hooks/usePageTitle.js'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <section className="not-found container">
      <p className="eyebrow">404</p>
      <h1>This table is empty</h1>
      <p>The page you are looking for does not exist - but the kitchen is still open.</p>
      <Link to="/" className="btn btn-primary">
        Back to home
      </Link>
    </section>
  )
}
