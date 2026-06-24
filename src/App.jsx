import { useState } from 'react'
import './App.css'
import Home from './components/Home.jsx'
import AutocompleteSearch from './components/AutocompleteSearch.jsx'
import InfiniteScrollFeed from './components/InfiniteScrollFeed.jsx'
import RealTimeChat from './components/RealTimeChat.jsx'
import LargeDataTable from './components/LargeDataTable.jsx'
import Dashboard from './components/Dashboard.jsx'

function App() {
  const [currentView, setCurrentView] = useState('home')

  const views = {
    home: <Home setView={setCurrentView} />,
    autocomplete: <AutocompleteSearch />,
    infiniteScroll: <InfiniteScrollFeed />,
    chat: <RealTimeChat />,
    table: <LargeDataTable />,
    dashboard: <Dashboard />
  }

  return (
    <div className="App">
      {currentView === 'home' ? (
        views.home
      ) : (
        <div>
          <button className="back-button" onClick={() => setCurrentView('home')}>
            ← Back to Home
          </button>
          {views[currentView]}
        </div>
      )}
    </div>
  )
}

export default App