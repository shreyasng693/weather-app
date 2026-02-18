import { useState, useEffect } from 'react'
import { fetchCurrentWeather, fetchMarineWeather } from '../api/weatherstack'
import type { MarineResponse, ApiError } from '../api/weatherstack'

interface MarineWeatherProps {
  location: string
}

export default function MarineWeather({ location }: MarineWeatherProps) {
  const [marineData, setMarineData] = useState<MarineResponse | null>(null)
  const [marineQuery, setMarineQuery] = useState(location)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const isCoords = /^-?\d+\.?\d*,\s*-?\d+\.?\d*$/.test(location.trim())
    const query = isCoords ? location.trim() : location
    setMarineQuery(query)
    setLoading(true)
    setError(null)

    const run = async () => {
      try {
        const res = await fetchMarineWeather(query)
        if ('error' in res) {
          const err = res as ApiError
          if (err.error.code === 616 || err.error.code === 617 || err.error.code === 601) {
            const currentRes = await fetchCurrentWeather(location)
            if ('location' in currentRes && currentRes.location) {
              const { lat, lon } = currentRes.location
              const marineRes = await fetchMarineWeather(`${lat},${lon}`)
              if (!('error' in marineRes)) setMarineData(marineRes as MarineResponse)
              else setError((marineRes as ApiError).error.info)
            } else {
              setError(err.error.info)
            }
          } else {
            setError(err.error.info || 'Marine data not available for this location')
          }
          setMarineData(null)
        } else {
          setMarineData(res as MarineResponse)
        }
      } catch {
        setError('Network error')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [location])

  if (loading) return <LoadingCard />
  if (error) return <ErrorCard message={error} />
  if (!marineData?.current) return null

  const current = marineData.current as MarineResponse['current'] & {
    wave_height_m?: number
    wave_direction?: string
    wave_period_secs?: number
    water_temp_c?: number
  }
  const loc = marineData.location

  return (
    <div className="glass card weather-card">
      <h2 className="weather-location">Marine — {loc.name || marineQuery}</h2>
      <p className="weather-meta">{loc.country || 'Ocean'} • {loc.localtime}</p>
      <div className="marine-grid">
        {current.wave_height_m != null && (
          <div className="stat">
            <span className="stat-label">Wave height</span>
            <span>{current.wave_height_m} m</span>
          </div>
        )}
        {current.wave_direction && (
          <div className="stat">
            <span className="stat-label">Wave direction</span>
            <span>{current.wave_direction}</span>
          </div>
        )}
        {current.wave_period_secs != null && (
          <div className="stat">
            <span className="stat-label">Wave period</span>
            <span>{current.wave_period_secs} s</span>
          </div>
        )}
        {current.water_temp_c != null && (
          <div className="stat">
            <span className="stat-label">Water temp</span>
            <span>{current.water_temp_c}°C</span>
          </div>
        )}
        {current.wind_speed != null && (
          <div className="stat">
            <span className="stat-label">Wind</span>
            <span>{current.wind_speed} km/h {current.wind_dir || ''}</span>
          </div>
        )}
        {current.pressure != null && (
          <div className="stat">
            <span className="stat-label">Pressure</span>
            <span>{current.pressure} mb</span>
          </div>
        )}
      </div>
      <p className="marine-hint">For coastal/ocean locations. Use lat,lon (e.g. 51.5,-0.1) for best results.</p>
    </div>
  )
}

function LoadingCard() {
  return (
    <div className="glass card weather-card loading">
      <div className="loading-spinner" />
      <p>Loading marine weather...</p>
    </div>
  )
}

function ErrorCard({ message }: { message: string }) {
  return (
    <div className="glass card weather-card error">
      <p className="error-text">{message}</p>
      <p className="error-hint">Marine data requires coordinates. Search a city first, or use lat,lon format.</p>
    </div>
  )
}
