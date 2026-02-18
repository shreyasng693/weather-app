import { useState } from 'react'
import type { FormEvent } from 'react'

interface LocationFilterProps {
  value: string
  onChange: (value: string) => void
}

export default function LocationFilter({ value, onChange }: LocationFilterProps) {
  const [input, setInput] = useState(value)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (trimmed) onChange(trimmed)
  }

  return (
    <form onSubmit={handleSubmit} className="location-form">
      <label htmlFor="location" className="sr-only">Location</label>
      <input
        id="location"
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="City, ZIP, or coordinates (e.g. London, 40.71,-74.00)"
        className="location-input"
        autoComplete="off"
      />
      <button type="submit" className="location-btn">Search</button>
    </form>
  )
}
