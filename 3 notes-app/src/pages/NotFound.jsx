import { Link } from 'react-router-dom'

export default function NotFound() {
  return <p className="empty">That page or note doesn’t exist. <Link to="/">Back to all notes</Link></p>
}
