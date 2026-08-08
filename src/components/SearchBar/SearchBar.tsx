import { CATEGORIES, type ComponentCategory } from '../../database/schema'
import './SearchBar.css'

interface SearchBarProps {
  keyword: string
  onKeywordChange: (value: string) => void
  category: ComponentCategory | 'All'
  onCategoryChange: (value: ComponentCategory | 'All') => void
}

export default function SearchBar({ keyword, onKeywordChange, category, onCategoryChange }: SearchBarProps) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="608 bearing, NEMA 17, 12V power supply..."
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        className="search-bar-input"
      />
      <select value={category} onChange={(e) => onCategoryChange(e.target.value as ComponentCategory | 'All')}>
        <option value="All">All categories</option>
        {CATEGORIES.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>
    </div>
  )
}
