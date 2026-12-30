import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import NoteCard from '../components/NoteCard.jsx'

export default function Home({ notes }) {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const setQuery = (q) => setParams(q ? { q } : {}, { replace: true })

  const term = query.trim().toLowerCase()
  const visible = notes
    .filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(term))
    .sort((a, b) => b.updatedAt - a.updatedAt)

  if (notes.length === 0) {
    return <p className="empty">No notes yet. Select “New note” to write your first one.</p>
  }

  return (
    <>
      <SearchBar value={query} onChange={setQuery} />
      {visible.length === 0 ? (
        <p className="empty">No notes match “{query}”. Try another word.</p>
      ) : (
        <div className="grid">
          {visible.map((note) => <NoteCard key={note.id} note={note} />)}
        </div>
      )}
    </>
  )
}
