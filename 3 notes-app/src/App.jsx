import { Routes, Route } from 'react-router-dom'
import useLocalStorage from './hooks/useLocalStorage.js'
import Header from './components/Header.jsx'
import Home from './pages/Home.jsx'
import NoteView from './pages/NoteView.jsx'
import NoteEditor from './pages/NoteEditor.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  const [notes, setNotes] = useLocalStorage('notes', [])

  const addNote = (data) => {
    const note = { id: crypto.randomUUID(), ...data, updatedAt: Date.now() }
    setNotes((prev) => [note, ...prev])
    return note.id
  }

  const updateNote = (id, data) =>
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, ...data, updatedAt: Date.now() } : n))
    )

  const deleteNote = (id) => setNotes((prev) => prev.filter((n) => n.id !== id))

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home notes={notes} />} />
          <Route path="/new" element={<NoteEditor key="new" onSave={addNote} />} />
          <Route path="/notes/:id" element={<NoteView notes={notes} onDelete={deleteNote} />} />
          <Route path="/notes/:id/edit" element={<NoteEditor key="edit" notes={notes} onSave={updateNote} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}
