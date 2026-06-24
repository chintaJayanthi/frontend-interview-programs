import { useState, useEffect, useCallback } from 'react'
import '../styles/InterviewPages.css'

// Mock API function to fetch posts
const fetchPosts = async (page, signal) => {
  await new Promise(resolve => setTimeout(resolve, 500)) // Simulate delay

  if (signal.aborted) throw new Error('Aborted')

  // Mock data: generate posts
  const posts = []
  for (let i = (page - 1) * 10 + 1; i <= page * 10; i++) {
    posts.push({
      id: i,
      title: `Post ${i}`,
      content: `This is the content of post ${i}. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.`,
      image: `https://picsum.photos/400/200?random=${i}`
    })
  }

  return posts
}

function InfiniteScrollFeed() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [showInfo, setShowInfo] = useState(false)

  const loadMorePosts = useCallback(async () => {
    if (loading || !hasMore) return

    setLoading(true)
    const abortController = new AbortController()

    try {
      const newPosts = await fetchPosts(page, abortController.signal)
      if (newPosts.length === 0) {
        setHasMore(false)
      } else {
        setPosts(prev => [...prev, ...newPosts])
        setPage(prev => prev + 1)
      }
    } catch (error) {
      if (error.message !== 'Aborted') {
        console.error('Error loading posts:', error)
      }
    } finally {
      setLoading(false)
    }

    return () => abortController.abort()
  }, [page, loading, hasMore])

  // Initial load
  useEffect(() => {
    loadMorePosts()
  }, [])

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          loadMorePosts()
        }
      },
      { threshold: 1.0 }
    )

    const sentinel = document.getElementById('sentinel')
    if (sentinel) observer.observe(sentinel)

    return () => {
      if (sentinel) observer.unobserve(sentinel)
    }
  }, [loadMorePosts, hasMore, loading])

  return (
    <div className="interview-page">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>📜 Infinite Scroll Feed</h1>
            <p>Scroll down to load more posts automatically</p>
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
            <h3>What is Infinite Scroll?</h3>
            <p>
              <strong>Infinite Scroll</strong> is a pagination pattern that automatically loads new content as users reach the bottom of the page.
            </p>
            <h4>Key Concepts:</h4>
            <ul>
              <li><strong>Intersection Observer API:</strong> Detects when user scrolls near bottom</li>
              <li><strong>Lazy Loading:</strong> Images load only when visible</li>
              <li><strong>Pagination:</strong> Tracks page number to fetch more data</li>
              <li><strong>Loading States:</strong> Shows feedback while fetching</li>
            </ul>
            <h4>Real-world Examples:</h4>
            <p>Twitter/X, Instagram, Facebook, Pinterest</p>
          </div>
        </div>
      )}

      <div className="feed-container">
        {posts.map(post => (
          <div key={post.id} className="feed-item">
            <img src={post.image} alt={post.title} loading="lazy" />
            <div className="feed-item-content">
              <h3>{post.title}</h3>
              <p>{post.content}</p>
            </div>
          </div>
        ))}
      </div>

      {loading && <div className="feed-loading">⏳ Loading more posts...</div>}
      {!hasMore && <div className="feed-end">✓ No more posts to load</div>}
      <div id="sentinel" style={{ height: '20px' }}></div>
    </div>
  )
}

export default InfiniteScrollFeed