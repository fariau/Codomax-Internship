import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'

export default function NoteView({ notes, onDelete }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const [confirming, setConfirming] = useState(false)
  const note = notes.find((n) => n.id === id)

  if (!note) return <NotFound />

  const handleDelete = () => {
    onDelete(id)
    navigate('/', { replace: true })
  }

  return (
    <article className="sheet">
      <h1>{note.title}</h1>
      <p className="body">{note.body}</p>
      <div className="actions">
        <Link to="edit" relative="path" className="button">Edit note</Link>
        {confirming ? (
          <>
            <button className="danger" onClick={handleDelete}>Yes, delete</button>
            <button className="plain" onClick={() => setConfirming(false)}>Keep note</button>
          </>
        ) : (
          <button className="plain" onClick={() => setConfirming(true)}>Delete note</button>
        )}
      </div>
    </article>
  )
}
