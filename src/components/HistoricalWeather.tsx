import { useState, useEffect } from 'react'
import { fetchHistoricalWeather, type HistoricalResponse, type ApiError } from '../api/weatherstack'

interface HistoricalWeatherProps {
  location: string
}

export default function HistoricalWeather({ location }: HistoricalWeatherProps) {
  const [date, setDate] = useState(() => {
    const d = new Date()
    d.setMonth(d.getMonth() - 1)
    return d.toISOString().slice(0, 10)
  })
  const [data, setData] = useState<HistoricalResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const load = () => {
    setLoading(true)
    setError(null)
    fetchHistoricalWeather(location, date).then((res) => {
      if ('error' in res) {
        const err = res as ApiError
        setError(err.error.info || 'Failed to fetch historical weather')
        setData(null)
      } else {
        setData(res as HistoricalResponse)
      }
    }).catch(() => setError('Network error')).finally(() => setLoading(false))
  }

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchHistoricalWeather(location, date).then((res) => {
      if ('error' in res) {
        const err = res as ApiError
        setError(err.error.info || 'Failed to fetch historical weather')
        setData(null)
      } else {
        setData(res as HistoricalResponse)
      }
    }).catch(() => setError('Network error')).finally(() => setLoading(false))
  }, [location])

  const historical = data?.historical ? Object.values(data.historical)[0] : null

  return (
    <div className="glass card weather-card">
      <div className="historical-controls">
        <label>
          <span className="stat-label">Date</span>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="date-input"
          />
        </label>
        <button onClick={load} disabled={loading} className="location-btn">Fetch</button>
      </div>
      {loading && <div className="loading-inline"><div className="loading-spinner small" /> Loading...</div>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && historical && (
        <>
          <h2 className="weather-location">{data?.location?.name}, {data?.location?.country}</h2>
          <p className="weather-meta">{historical.date}</p>
          <div className="weather-main">
            <span className="temp-range">
              {historical.mintemp}° — {historical.maxtemp}°C
            </span>
            <span className="desc">Avg {historical.avgtemp}°C</span>
          </div>
          <div className="weather-grid">
            <div className="stat"><span className="stat-label">Sun hours</span><span>{historical.sunhour}h</span></div>
            <div className="stat"><span className="stat-label">UV</span><span>{historical.uv_index}</span></div>
            <div className="stat"><span className="stat-label">Snow</span><span>{historical.totalsnow} cm</span></div>
          </div>
          {historical.astro && (
            <div className="astro">
              <span>Sunrise {historical.astro.sunrise}</span>
              <span>Sunset {historical.astro.sunset}</span>
            </div>
          )}
        </>
      )}
    </div>
  )
}
