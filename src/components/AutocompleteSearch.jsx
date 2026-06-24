import { useState, useEffect, useCallback, useRef } from 'react'
import '../styles/InterviewPages.css'

const fetchSuggestions = async (query, signal) => {
  await new Promise(resolve => setTimeout(resolve, 300))
  if (signal.aborted) throw new Error('Aborted')

  const allSuggestions = [
    'Apple', 'Banana', 'Cherry', 'Date', 'Elderberry', 'Fig', 'Grape', 'Honeydew',
    'Kiwi', 'Kola', 'Lemon', 'Mango', 'Orange', 'Peach', 'Quince', 'Raspberry', 'Strawberry',
    'Tomato', 'Ugli fruit', 'Vanilla', 'Watermelon', 'Xigua', 'Yellow passionfruit', 'Zucchini'
  ]

  return allSuggestions.filter(item =>
    item.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 5)
}

const cache = new Map()

function debounce(func, delay) {
  let timeoutId
  return (...args) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => func.apply(null, args), delay)
  }
}

function highlightMatch(text, query) {
  if (!query.trim()) return text
  const regex = new RegExp(`(${query})`, 'gi')
  const parts = text.split(regex)
  return parts.map((part, i) => 
    regex.test(part) ? <mark key={i} style={{ backgroundColor: '#ffeb3b', fontWeight: 'bold' }}>{part}</mark> : part
  )
}

function AutocompleteSearch() {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [selected, setSelected] = useState('')
  const [highlighted, setHighlighted] = useState(-1)
  const [showInfo, setShowInfo] = useState(false)
  const inputRef = useRef(null)
  const suggestionsRef = useRef(null)

  const debouncedSearch = useCallback(
    debounce(async (searchQuery, abortController) => {
      if (!searchQuery.trim()) {
        setSuggestions([])
        return
      }

      if (cache.has(searchQuery)) {
        setSuggestions(cache.get(searchQuery))
        setHighlighted(-1)
        return
      }

      setLoading(true)
      try {
        const results = await fetchSuggestions(searchQuery, abortController.signal)
        cache.set(searchQuery, results)
        setSuggestions(results)
        setHighlighted(-1)
      } catch (error) {
        if (error.message !== 'Aborted') {
          console.error('Error fetching suggestions:', error)
        }
      } finally {
        setLoading(false)
      }
    }, 500),
    []
  )

  useEffect(() => {
    const abortController = new AbortController()
    debouncedSearch(query, abortController)
    return () => abortController.abort()
  }, [query, debouncedSearch])

  const handleSelect = (suggestion) => {
    setSelected(suggestion)
    setQuery(suggestion)
    setSuggestions([])
    setHighlighted(-1)
  }

  const handleKeyDown = (e) => {
    if (suggestions.length === 0) return

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault()
        setHighlighted(prev => (prev + 1) % suggestions.length)
        break
      case 'ArrowUp':
        e.preventDefault()
        setHighlighted(prev => (prev - 1 + suggestions.length) % suggestions.length)
        break
      case 'Enter':
        e.preventDefault()
        if (highlighted >= 0) {
          handleSelect(suggestions[highlighted])
        }
        break
      case 'Escape':
        setSuggestions([])
        setHighlighted(-1)
        break
      default:
        break
    }
  }

  useEffect(() => {
    if (highlighted >= 0 && suggestionsRef.current) {
      const items = suggestionsRef.current.querySelectorAll('li')
      items[highlighted]?.scrollIntoView({ block: 'nearest' })
    }
  }, [highlighted])

  return (
    <div style={{ maxWidth: '500px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2>🎯 Autocomplete Search</h2>
        <button 
          className="info-button"
          onClick={() => setShowInfo(!showInfo)}
          title="What is this?"
        >
          ℹ️
        </button>
      </div>
      
      <div style={{ marginBottom: '15px' }}>
        <p><strong>Selected:</strong> {selected || '(None yet)'}</p>
      </div>

      {showInfo && (
        <div className="info-modal">
          <div className="modal-content">
            <button className="close-button" onClick={() => setShowInfo(false)}>×</button>
            <h3>What is Autocomplete?</h3>
            <p>
              <strong>Autocomplete</strong> is a search feature that provides real-time suggestions as users type.
            </p>
            <h4>Key Concepts:</h4>
            <ul>
              <li><strong>Debouncing:</strong> Waits 500ms after typing stops before fetching (reduces API calls)</li>
              <li><strong>Caching:</strong> Stores previous results to avoid refetching</li>
              <li><strong>AbortController:</strong> Cancels outdated requests if user types faster</li>
              <li><strong>Keyboard Navigation:</strong> Support arrow keys and Enter for accessibility</li>
            </ul>
            <h4>Real-world Examples:</h4>
            <p>Google Search, Netflix search, GitHub autocomplete</p>
          </div>
        </div>
      )}
      
      <div style={{ marginBottom: '15px' }}>
        <p><strong>Selected:</strong> {selected || '(None yet)'}</p>
      </div>

      <div style={{ position: 'relative' }}>
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type to search (try 'a', 'be', etc)..."
          style={{
            width: '100%',
            padding: '10px',
            fontSize: '16px',
            border: '2px solid #ddd',
            borderRadius: '4px',
            boxSizing: 'border-box',
            outline: 'none',
            transition: 'border-color 0.2s'
          }}
          onFocus={(e) => e.target.style.borderColor = '#4CAF50'}
          onBlur={(e) => e.target.style.borderColor = '#ddd'}
        />

        {loading && (
          <div style={{ color: '#4CAF50', fontSize: '14px', marginTop: '8px' }}>
            ⏳ Loading...
          </div>
        )}

        {query && suggestions.length === 0 && !loading && (
          <div style={{ color: '#999', fontSize: '14px', marginTop: '8px' }}>
            No results found
          </div>
        )}

        {suggestions.length > 0 && (
          <ul
            ref={suggestionsRef}
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              listStyle: 'none',
              padding: 0,
              margin: '5px 0 0 0',
              border: '1px solid #ddd',
              borderRadius: '4px',
              maxHeight: '200px',
              overflowY: 'auto',
              backgroundColor: 'white',
              boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
              zIndex: 10
            }}
          >
            {suggestions.map((suggestion, index) => (
              <li
                key={index}
                onClick={() => handleSelect(suggestion)}
                onMouseEnter={() => setHighlighted(index)}
                style={{
                  padding: '10px',
                  cursor: 'pointer',
                  borderBottom: index < suggestions.length - 1 ? '1px solid #eee' : 'none',
                  backgroundColor: highlighted === index ? '#f0f0f0' : 'white',
                  transition: 'background-color 0.15s'
                }}
              >
                {highlightMatch(suggestion, query)}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div style={{ marginTop: '30px', padding: '15px', backgroundColor: '#f5f5f5', borderRadius: '4px' }}>
        <h3>💡 Features</h3>
        <ul style={{ fontSize: '14px', lineHeight: '1.8', margin: '0', paddingLeft: '20px' }}>
          <li>✅ <strong>Debouncing:</strong> Waits 500ms before fetching (reduces API calls)</li>
          <li>✅ <strong>Caching:</strong> Stores results (no refetch for same query)</li>
          <li>✅ <strong>Request Cancellation:</strong> Old requests cancelled if you type fast</li>
          <li>✅ <strong>Keyboard Navigation:</strong> Use ↑↓ arrows, Enter to select, Esc to close</li>
          <li>✅ <strong>Text Highlighting:</strong> Matches are highlighted in yellow</li>
          <li>✅ <strong>Auto-scroll:</strong> Highlighted item scrolls into view</li>
        </ul>
      </div>
    </div>
  )
}

export default AutocompleteSearch