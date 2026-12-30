import { Link } from 'react-router-dom'

export default function NoteCard({ note }) {
  return (
    <Link to={`/notes/${note.id}`} className="card">
      <h2>{note.title}</h2>
      <p>{note.body}</p>
      <time>{new Date(note.updatedAt).toLocaleDateString()}</time>
    </Link>
  )
}
