export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="search"
      className="search"
      placeholder="Search by title or text"
      aria-label="Search notes"
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  )
}
