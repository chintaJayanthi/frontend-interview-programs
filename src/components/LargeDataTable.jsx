import { useState, useMemo, useEffect, useRef } from 'react'
import '../styles/InterviewPages.css'

// Generate mock data
const generateData = (count) => {
  const data = []
  for (let i = 1; i <= count; i++) {
    data.push({
      id: i,
      name: `Item ${i}`,
      category: ['A', 'B', 'C'][Math.floor(Math.random() * 3)],
      value: Math.floor(Math.random() * 1000),
      date: new Date(Date.now() - Math.random() * 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
    })
  }
  return data
}

const ROW_HEIGHT = 40
const VISIBLE_ROWS = 20
const TOTAL_ROWS = 10000

function LargeDataTable() {
  const [data] = useState(() => generateData(TOTAL_ROWS))
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' })
  const [filter, setFilter] = useState('')
  const [scrollTop, setScrollTop] = useState(0)
  const [showInfo, setShowInfo] = useState(false)
  const containerRef = useRef(null)

  const filteredData = useMemo(() => {
    return data.filter(item =>
      item.name.toLowerCase().includes(filter.toLowerCase()) ||
      item.category.toLowerCase().includes(filter.toLowerCase())
    )
  }, [data, filter])

  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData

    return [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? -1 : 1
      }
      if (a[sortConfig.key] > b[sortConfig.key]) {
        return sortConfig.direction === 'asc' ? 1 : -1
      }
      return 0
    })
  }, [filteredData, sortConfig])

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }))
  }

  const handleScroll = (e) => {
    setScrollTop(e.target.scrollTop)
  }

  const startIndex = Math.floor(scrollTop / ROW_HEIGHT)
  const endIndex = Math.min(startIndex + VISIBLE_ROWS, sortedData.length)
  const visibleData = sortedData.slice(startIndex, endIndex)

  const totalHeight = sortedData.length * ROW_HEIGHT

  return (
    <div className="interview-page">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>📊 Large Data Table</h1>
            <p>Display 10,000+ rows efficiently with virtualization</p>
          </div>
          <button 
            className="info-button"
            onClick={() => setShowInfo(!showInfo)}
            title="What is this?"
          >
            ℹ️
          </button>
        </div>
      </div>

      {showInfo && (
        <div className="info-modal">
          <div className="modal-content">
            <button className="close-button" onClick={() => setShowInfo(false)}>×</button>
            <h3>What is Virtual Scrolling?</h3>
            <p>
              <strong>Virtual Scrolling</strong> (or windowing) is a technique to efficiently render large lists by only rendering visible items.
            </p>
            <h4>Key Concepts:</h4>
            <ul>
              <li><strong>Virtualization:</strong> Only render visible rows (20 instead of 10,000)</li>
              <li><strong>Sorting:</strong> Click column headers to sort by that field</li>
              <li><strong>Filtering:</strong> Search and filter results in real-time</li>
              <li><strong>Scroll Detection:</strong> Track scroll position and update visible range</li>
              <li><strong>Performance:</strong> Handles thousands of rows smoothly</li>
            </ul>
            <h4>Real-world Examples:</h4>
            <p>Google Sheets, Excel, Jira, GitHub issue lists</p>
          </div>
        </div>
      )}

      <div className="table-container">
        <div className="table-controls">
          <input
            type="text"
            placeholder="🔍 Filter by name or category..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
          <div style={{ color: '#999', fontSize: '0.95rem', whiteSpace: 'nowrap' }}>
            Showing {startIndex + 1} - {endIndex} of {sortedData.length} items
          </div>
        </div>

        <div className="table-wrapper">
          <div
            ref={containerRef}
            style={{
              height: `${VISIBLE_ROWS * ROW_HEIGHT}px`,
              overflow: 'auto'
            }}
            onScroll={handleScroll}
          >
            <div style={{ height: `${totalHeight}px`, position: 'relative' }}>
              <table className="virtual-table" style={{ position: 'absolute', top: `${startIndex * ROW_HEIGHT}px` }}>
                <thead>
                  <tr>
                    <th onClick={() => handleSort('id')}>
                      ID {sortConfig.key === 'id' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th onClick={() => handleSort('name')}>
                      Name {sortConfig.key === 'name' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th onClick={() => handleSort('category')}>
                      Category {sortConfig.key === 'category' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th onClick={() => handleSort('value')}>
                      Value {sortConfig.key === 'value' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                    <th onClick={() => handleSort('date')}>
                      Date {sortConfig.key === 'date' && (sortConfig.direction === 'asc' ? '↑' : '↓')}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {visibleData.map((item) => (
                    <tr key={item.id} style={{ height: `${ROW_HEIGHT}px` }}>
                      <td>{item.id}</td>
                      <td>{item.name}</td>
                      <td>{item.category}</td>
                      <td>${item.value.toLocaleString()}</td>
                      <td>{item.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LargeDataTable