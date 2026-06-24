import { useState, useEffect, createContext, useContext } from 'react'
import '../styles/InterviewPages.css'

// Mock API functions
const fetchStats = async () => {
  await new Promise(resolve => setTimeout(resolve, 1000))
  return { users: 1234, orders: 567, revenue: 89012 }
}

const fetchChartData = async () => {
  await new Promise(resolve => setTimeout(resolve, 1500))
  return [
    { month: 'Jan', value: 100 },
    { month: 'Feb', value: 200 },
    { month: 'Mar', value: 150 },
    { month: 'Apr', value: 300 }
  ]
}

const fetchRecentActivity = async () => {
  await new Promise(resolve => setTimeout(resolve, 800))
  return [
    { id: 1, action: 'User logged in', time: '2 min ago' },
    { id: 2, action: 'Order placed', time: '5 min ago' },
    { id: 3, action: 'Payment received', time: '10 min ago' }
  ]
}

// Context for state management
const DashboardContext = createContext()

function DashboardProvider({ children }) {
  const [stats, setStats] = useState(null)
  const [chartData, setChartData] = useState(null)
  const [activity, setActivity] = useState(null)
  const [loading, setLoading] = useState({ stats: true, chart: true, activity: true })

  const refreshData = async () => {
    setLoading({ stats: true, chart: true, activity: true })

    try {
      const [statsData, chartData, activityData] = await Promise.all([
        fetchStats(),
        fetchChartData(),
        fetchRecentActivity()
      ])

      setStats(statsData)
      setChartData(chartData)
      setActivity(activityData)
    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading({ stats: false, chart: false, activity: false })
    }
  }

  useEffect(() => {
    refreshData()
  }, [])

  return (
    <DashboardContext.Provider value={{ stats, chartData, activity, loading, refreshData }}>
      {children}
    </DashboardContext.Provider>
  )
}

function useDashboard() {
  return useContext(DashboardContext)
}

// Widget components
function StatsWidget() {
  const { stats, loading } = useDashboard()

  if (loading.stats) {
    return (
      <div className="dashboard-card">
        <h3 className="card-title">📊 Statistics</h3>
        <div className="loading-skeleton" style={{ height: '30px' }}></div>
        <div className="loading-skeleton" style={{ height: '30px' }}></div>
        <div className="loading-skeleton" style={{ height: '30px' }}></div>
      </div>
    )
  }

  return (
    <div className="dashboard-card">
      <h3 className="card-title">📊 Statistics</h3>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '15px', marginTop: '20px' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="stat-value">{stats.users.toLocaleString()}</div>
          <div className="stat-label">Total Users</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div className="stat-value">{stats.orders}</div>
          <div className="stat-label">Orders</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div className="stat-value">${(stats.revenue / 1000).toFixed(0)}K</div>
          <div className="stat-label">Revenue</div>
        </div>
      </div>
    </div>
  )
}

function ChartWidget() {
  const { chartData, loading } = useDashboard()

  if (loading.chart) {
    return (
      <div className="dashboard-card">
        <h3 className="card-title">📈 Monthly Trends</h3>
        <div className="loading-skeleton" style={{ height: '150px' }}></div>
      </div>
    )
  }

  const maxValue = Math.max(...chartData.map(d => d.value))

  return (
    <div className="dashboard-card">
      <h3 className="card-title">📈 Monthly Trends</h3>
      <div className="chart-container">
        {chartData.map((data, index) => (
          <div key={index} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              className="chart-bar"
              style={{ height: `${(data.value / maxValue) * 100}%`, marginBottom: '8px' }}
              title={`${data.month}: ${data.value}`}
            ></div>
            <span style={{ fontSize: '0.85rem', color: '#999', fontWeight: '600' }}>{data.month}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ActivityWidget() {
  const { activity, loading } = useDashboard()

  if (loading.activity) {
    return (
      <div className="dashboard-card">
        <h3 className="card-title">🔔 Recent Activity</h3>
        <div className="loading-skeleton"></div>
        <div className="loading-skeleton"></div>
        <div className="loading-skeleton"></div>
      </div>
    )
  }

  return (
    <div className="dashboard-card">
      <h3 className="card-title">🔔 Recent Activity</h3>
      <ul className="activity-list">
        {activity.map(item => (
          <li key={item.id} className="activity-item">
            <span className="activity-action">{item.action}</span>
            <span className="activity-time">{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Dashboard() {
  const [showInfo, setShowInfo] = useState(false)

  return (
    <DashboardProvider>
      <div className="interview-page">
        <div className="page-header">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h1>📈 Dashboard with Widgets</h1>
              <p>Real-time data visualization and analytics</p>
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
              <h3>What is a Dashboard?</h3>
              <p>
                <strong>Dashboard</strong> is a UI that aggregates data from multiple sources and displays it in widgets with real-time updates.
              </p>
              <h4>Key Concepts:</h4>
              <ul>
                <li><strong>Widget Pattern:</strong> Modular, reusable components with context</li>
                <li><strong>Context API:</strong> Share dashboard state across widgets</li>
                <li><strong>Parallel Loading:</strong> Fetch multiple data sources simultaneously</li>
                <li><strong>Loading States:</strong> Show skeleton loaders while fetching</li>
                <li><strong>Data Visualization:</strong> Charts, stats, activity feeds</li>
                <li><strong>Refresh Capability:</strong> Reload all data on demand</li>
              </ul>
              <h4>Real-world Examples:</h4>
              <p>Stripe Dashboard, Analytics, Admin Panels, Project Management Tools</p>
            </div>
          </div>
        )}

        <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
          <DashboardContent />
        </div>
      </div>
    </DashboardProvider>
  )
}

function DashboardContent() {
  const { refreshData } = useDashboard()
  
  return (
    <>
      <button 
        onClick={refreshData}
        style={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          border: 'none',
          padding: '10px 20px',
          borderRadius: '6px',
          cursor: 'pointer',
          fontWeight: '600',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.target.style.transform = 'scale(1.05)'
          e.target.style.boxShadow = '0 5px 15px rgba(102, 126, 234, 0.4)'
        }}
        onMouseLeave={(e) => {
          e.target.style.transform = 'scale(1)'
          e.target.style.boxShadow = 'none'
        }}
      >
        🔄 Refresh Data
      </button>
    </>
  )
}

export default Dashboard