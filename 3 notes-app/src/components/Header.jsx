import { Link } from 'react-router-dom'

export default function Header() {
  return (
    <header>
      <Link to="/" className="brand">Notes</Link>
      <Link to="/new" className="button">New note</Link>
    </header>
  )
}
