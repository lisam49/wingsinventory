import React, { useState } from 'react'

export default function Search({ onSearch }) {
  const [query, setQuery] = useState('')

  function handleSearch() {
    if (!query) return
    onSearch(query)
  }

  return (
    <div className="search-bar">
      <input
        placeholder="Type your search..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />
      <button className="btn" onClick={handleSearch}>Search</button>
    </div>
  )
}
