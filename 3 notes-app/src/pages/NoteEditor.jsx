import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import NotFound from './NotFound.jsx'

export default function NoteEditor({ notes = [], onSave }) {
  const { id } = useParams()
  const navigate = useNavigate()
  const existing = notes.find((n) => n.id === id)
  const [title, setTitle] = useState(existing?.title ?? '')
  const [body, setBody] = useState(existing?.body ?? '')
  const [error, setError] = useState('')

  if (id && !existing) return <NotFound />

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return setError('Add a title to save this note.')
    const data = { title: title.trim(), body: body.trim() }
    const savedId = id ? (onSave(id, data), id) : onSave(data)
    navigate(`/notes/${savedId}`, { replace: true })
  }

  return (
    <form className="sheet" onSubmit={handleSubmit}>
      <label>Title
        <input value={title} onChange={(e) => setTitle(e.target.value)} autoFocus />
      </label>
      <label>Note
        <textarea rows="10" value={body} onChange={(e) => setBody(e.target.value)} />
      </label>
      {error && <p role="alert" className="error">{error}</p>}
      <div className="actions">
        <button type="submit" className="button">Save note</button>
        <button type="button" className="plain" onClick={() => navigate(-1)}>Cancel</button>
      </div>
    </form>
  )
}
