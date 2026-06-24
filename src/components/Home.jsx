import React from 'react'
import '../styles/Home.css'

const problems = [
  {
    id: 'autocomplete',
    number: 1,
    title: 'Autocomplete Search',
    description: 'Build a search input with real-time suggestions, debouncing, caching, and keyboard navigation.',
    icon: '🔍',
    topics: ['React Hooks', 'Debouncing', 'Caching', 'AbortController'],
    difficulty: 'Medium',
    difficulty_color: '#FFA500'
  },
  {
    id: 'infiniteScroll',
    number: 2,
    title: 'Infinite Scroll Feed',
    description: 'Implement a feed that loads more content as the user scrolls down with intersection observer.',
    icon: '📜',
    topics: ['Intersection Observer', 'Pagination', 'State Management'],
    difficulty: 'Medium',
    difficulty_color: '#FFA500'
  },
  {
    id: 'chat',
    number: 3,
    title: 'Real-Time Chat UI',
    description: 'Create a chat interface with message input, auto-scroll, and message rendering optimization.',
    icon: '💬',
    topics: ['Event Handling', 'Auto-scroll', 'Message Queuing'],
    difficulty: 'Hard',
    difficulty_color: '#FF6B6B'
  },
  {
    id: 'table',
    number: 4,
    title: 'Large Data Table',
    description: 'Build a virtualized table that handles thousands of rows with sorting, filtering, and pagination.',
    icon: '📊',
    topics: ['Virtualization', 'Sorting', 'Filtering', 'Performance'],
    difficulty: 'Hard',
    difficulty_color: '#FF6B6B'
  },
  {
    id: 'dashboard',
    number: 5,
    title: 'Dashboard with Widgets',
    description: 'Design a responsive dashboard with draggable widgets, real-time updates, and data visualization.',
    icon: '📈',
    topics: ['Drag & Drop', 'Responsive Design', 'Data Viz'],
    difficulty: 'Hard',
    difficulty_color: '#FF6B6B'
  }
]

function Home({ setView }) {
  return (
    <div className="home-container">
      {/* Header */}
      <header className="home-header">
        <div className="header-content">
          <h1 className="main-title">
            <span className="title-icon">🚀</span>
            Frontend Interview Challenges
          </h1>
          <p className="subtitle">
            Master 5 essential React patterns with real-world implementations
          </p>
        </div>
      </header>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-card">
          <div className="stat-icon">🎯</div>
          <div className="stat-number">5</div>
          <div className="stat-label">Challenges</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">⚡</div>
          <div className="stat-number">15+</div>
          <div className="stat-label">Concepts</div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">💡</div>
          <div className="stat-number">100%</div>
          <div className="stat-label">Practice</div>
        </div>
      </section>

      {/* Problems Grid */}
      <section className="problems-section">
        <h2 className="section-title">Problems</h2>
        <div className="problems-grid">
          {problems.map((problem) => (
            <div key={problem.id} className="problem-card">
              <div className="card-header">
                <div className="card-number">{problem.number}</div>
                <div className="card-icon">{problem.icon}</div>
              </div>

              <h3 className="card-title">{problem.title}</h3>
              <p className="card-description">{problem.description}</p>

              <div className="topics-list">
                {problem.topics.map((topic, idx) => (
                  <span key={idx} className="topic-tag">
                    {topic}
                  </span>
                ))}
              </div>

              <div className="card-footer">
                <span
                  className="difficulty-badge"
                  style={{ backgroundColor: problem.difficulty_color }}
                >
                  {problem.difficulty}
                </span>
                <button
                  className="play-button"
                  onClick={() => setView(problem.id)}
                >
                  Try It →
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Learning Path Section */}
      <section className="learning-section">
        <h2 className="section-title">Recommended Learning Path</h2>
        <div className="learning-path">
          <div className="path-step completed">
            <div className="step-circle">✓</div>
            <div className="step-content">
              <h4>Start: Autocomplete</h4>
              <p>Learn debouncing and caching basics</p>
            </div>
          </div>
          <div className="path-arrow">→</div>
          <div className="path-step active">
            <div className="step-circle">2</div>
            <div className="step-content">
              <h4>Infinite Scroll</h4>
              <p>Master Intersection Observer API</p>
            </div>
          </div>
          <div className="path-arrow">→</div>
          <div className="path-step">
            <div className="step-circle">3</div>
            <div className="step-content">
              <h4>Advanced: Chat & Table</h4>
              <p>Handle complex state and performance</p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="features-section">
        <h2 className="section-title">What You'll Learn</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">⚙️</div>
            <h3>React Patterns</h3>
            <p>Hooks, Context, Performance optimization</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🎨</div>
            <h3>UI/UX Best Practices</h3>
            <p>Responsive design, keyboard navigation</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">⚡</div>
            <h3>Performance</h3>
            <p>Debouncing, caching, virtualization</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🔍</div>
            <h3>Browser APIs</h3>
            <p>Intersection Observer, AbortController</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
