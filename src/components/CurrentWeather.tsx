import { useState, useEffect } from 'react'
import { fetchCurrentWeather, type CurrentResponse, type ApiError } from '../api/weatherstack'

interface CurrentWeatherProps {
  location: string
}

export default function CurrentWeather({ location }: CurrentWeatherProps) {
  const [data, setData] = useState<CurrentResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    setLoading(true)
    setError(null)
    fetchCurrentWeather(location).then((res) => {
      if ('error' in res) {
        const err = res as ApiError
        setError(err.error.info || 'Failed to fetch weather')
        setData(null)
      } else {
        setData(res as CurrentResponse)
      }
    }).catch(() => setError('Network error')).finally(() => setLoading(false))
  }, [location])

  if (loading) return <LoadingCard />
  if (error) return <ErrorCard message={error} />
  if (!data) return null

  const { location: loc, current } = data
  const icon = current.weather_icons?.[0]
  const desc = current.weather_descriptions?.[0] ?? '—'

  return (
    <div className="glass card weather-card">
      <div className="weather-header">
        <div>
          <h2 className="weather-location">{loc.name}, {loc.country}</h2>
          <p className="weather-meta">{loc.localtime} • {loc.region}</p>
        </div>
        {icon && <img src={icon} alt={desc} className="weather-icon" />}
      </div>
      <div className="weather-main">
        <span className="temp">{current.temperature}°C</span>
        <span className="desc">{desc}</span>
        <span className="feels">Feels like {current.feelslike}°C</span>
      </div>
      <div className="weather-grid">
        <div className="stat"><span className="stat-label">Wind</span><span>{current.wind_speed} km/h {current.wind_dir}</span></div>
        <div className="stat"><span className="stat-label">Humidity</span><span>{current.humidity}%</span></div>
        <div className="stat"><span className="stat-label">Pressure</span><span>{current.pressure} mb</span></div>
        <div className="stat"><span className="stat-label">Visibility</span><span>{current.visibility} km</span></div>
        <div className="stat"><span className="stat-label">UV</span><span>{current.uv_index}</span></div>
        <div className="stat"><span className="stat-label">Precip</span><span>{current.precip} mm</span></div>
      </div>
      {current.astro && (
        <div className="astro">
          <span>Sunrise {current.astro.sunrise}</span>
          <span>Sunset {current.astro.sunset}</span>
        </div>
      )}
    </div>
  )
}

function LoadingCard() {
  return (
    <div className="glass card weather-card loading">
      <div className="loading-spinner" />
      <p>Loading weather...</p>
    </div>
  )
}

function ErrorCard({ message }: { message: string }) {
  return (
    <div className="glass card weather-card error">
      <p className="error-text">{message}</p>
      <p className="error-hint">Try a different location or check the API plan limits.</p>
    </div>
  )
}
