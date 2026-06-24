import { useState, useEffect, useRef } from 'react'
import '../styles/InterviewPages.css'

// Mock WebSocket class
class MockWebSocket {
  constructor(url) {
    this.url = url
    this.onmessage = null
    this.onopen = null
    this.onclose = null
    this.onerror = null
    this.readyState = 0 // CONNECTING

    // Simulate connection
    setTimeout(() => {
      this.readyState = 1 // OPEN
      if (this.onopen) this.onopen()
    }, 1000)

    // Simulate receiving messages
    this.interval = setInterval(() => {
      if (this.readyState === 1 && this.onmessage) {
        const messages = [
          'Hello from server!',
          'How are you?',
          'Nice to meet you.',
          'What\'s up?',
          'Looks great!',
          'Thanks for chatting!'
        ]
        const randomMessage = messages[Math.floor(Math.random() * messages.length)]
        this.onmessage({ data: JSON.stringify({ type: 'message', content: randomMessage, timestamp: Date.now() }) })
      }
    }, 5000) // Every 5 seconds
  }

  send(data) {
    // Simulate sending
    setTimeout(() => {
      if (this.onmessage) {
        this.onmessage({ data: JSON.stringify({ type: 'sent', content: JSON.parse(data).content, timestamp: Date.now() }) })
      }
    }, 500)
  }

  close() {
    this.readyState = 3 // CLOSED
    if (this.onclose) this.onclose()
    clearInterval(this.interval)
  }
}

function RealTimeChat() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [connected, setConnected] = useState(false)
  const [sending, setSending] = useState(false)
  const [showInfo, setShowInfo] = useState(false)
  const wsRef = useRef(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const connect = () => {
    wsRef.current = new MockWebSocket('ws://mock-chat-server')

    wsRef.current.onopen = () => {
      setConnected(true)
      addMessage('System', 'Connected to chat', 'system')
    }

    wsRef.current.onmessage = (event) => {
      const data = JSON.parse(event.data)
      if (data.type === 'message') {
        addMessage('Server', data.content, 'received', data.timestamp)
      } else if (data.type === 'sent') {
        // Update optimistic message
        setMessages(prev => prev.map(msg =>
          msg.optimistic ? { ...msg, optimistic: false, timestamp: data.timestamp } : msg
        ))
      }
    }

    wsRef.current.onclose = () => {
      setConnected(false)
      addMessage('System', 'Disconnected from chat', 'system')
    }

    wsRef.current.onerror = (error) => {
      console.error('WebSocket error:', error)
      addMessage('System', 'Connection error', 'error')
    }
  }

  const disconnect = () => {
    if (wsRef.current) {
      wsRef.current.close()
      wsRef.current = null
    }
  }

  const addMessage = (sender, content, type, timestamp = Date.now()) => {
    setMessages(prev => [...prev, { id: Date.now() + Math.random(), sender, content, type, timestamp }])
  }

  const sendMessage = () => {
    if (!input.trim() || !connected || sending) return

    const messageContent = input.trim()
    setInput('')
    setSending(true)

    // Optimistic update
    addMessage('You', messageContent, 'sent', Date.now(), true)

    // Send via WebSocket
    if (wsRef.current) {
      wsRef.current.send(JSON.stringify({ content: messageContent }))
    }

    setTimeout(() => setSending(false), 500) // Simulate send delay
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      sendMessage()
    }
  }

  return (
    <div className="interview-page">
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>💬 Real-Time Chat UI</h1>
            <p>Connect to chat and send messages in real-time</p>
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
            <h3>What is Real-Time Chat?</h3>
            <p>
              <strong>Real-Time Chat</strong> is a messaging interface that uses WebSocket for instant message delivery between client and server.
            </p>
            <h4>Key Concepts:</h4>
            <ul>
              <li><strong>WebSocket:</strong> Two-way communication protocol for real-time data</li>
              <li><strong>Optimistic Updates:</strong> Show messages before server confirmation</li>
              <li><strong>Auto-scroll:</strong> Scroll to latest message automatically</li>
              <li><strong>Message States:</strong> Sending, sent, received, error states</li>
              <li><strong>Connection Management:</strong> Handle connect/disconnect lifecycle</li>
            </ul>
            <h4>Real-world Examples:</h4>
            <p>Slack, Discord, WhatsApp Web, Facebook Messenger</p>
          </div>
        </div>
      )}

      <div className="chat-container">
        <div className="connection-status">
          <span style={{ marginRight: '10px' }}>
            {connected ? '🟢 Connected' : '🔴 Disconnected'}
          </span>
          <button 
            onClick={connected ? disconnect : connect}
            style={{
              background: connected ? '#f44336' : '#4CAF50',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '600'
            }}
          >
            {connected ? 'Disconnect' : 'Connect'}
          </button>
        </div>

        <div className="chat-messages">
          {messages.map(msg => (
            <div key={msg.id} className={`message ${msg.type === 'sent' ? 'sent' : 'received'}`}>
              <div>
                <div className="message-bubble">
                  {msg.content}
                  {msg.optimistic && <span style={{ marginLeft: '5px', opacity: 0.7 }}>⏳</span>}
                </div>
                <div className="message-time" style={{ textAlign: msg.type === 'sent' ? 'right' : 'left' }}>
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        <div className="chat-input-area">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder={connected ? "Type a message..." : "Connect first..."}
            disabled={!connected || sending}
          />
          <button 
            onClick={sendMessage}
            disabled={!connected || sending || !input.trim()}
          >
            {sending ? '⏳' : '📤'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default RealTimeChat