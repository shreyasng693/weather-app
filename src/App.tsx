import { useState } from 'react'
import LocationFilter from './components/LocationFilter'
import CurrentWeather from './components/CurrentWeather'
import HistoricalWeather from './components/HistoricalWeather'
import MarineWeather from './components/MarineWeather'
import './App.css'

type Tab = 'current' | 'historical' | 'marine'

function App() {
  const [location, setLocation] = useState('London')
  const [activeTab, setActiveTab] = useState<Tab>('current')

  return (
    <div className="app">
      <header className="header">
        <h1 className="title">Weather Stack</h1>
        <p className="subtitle">Real-time & historical weather data</p>
      </header>

      <div className="glass card location-card">
        <LocationFilter value={location} onChange={setLocation} />
      </div>

      <nav className="tabs">
        {(['current', 'historical', 'marine'] as const).map((tab) => (
          <button
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab === 'current' && 'Current'}
            {tab === 'historical' && 'Historical'}
            {tab === 'marine' && 'Marine'}
          </button>
        ))}
      </nav>

      <main className="content">
        {activeTab === 'current' && <CurrentWeather location={location} />}
        {activeTab === 'historical' && <HistoricalWeather location={location} />}
        {activeTab === 'marine' && <MarineWeather location={location} />}
      </main>
    </div>
  )
}

export default App
