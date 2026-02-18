# Weather Stack

A React weather app with a glassmorphic UI that fetches data from the [Weatherstack API](https://weatherstack.com/).

## Features

- **Current Weather** — Real-time temperature, wind, humidity, pressure, and more
- **Historical Weather** — Past weather for any date (requires Standard plan or higher)
- **Marine Weather** — Wave height, direction, water temp for coastal/ocean locations (use lat,lon)
- **Location Filter** — Search by city name, ZIP code, or coordinates (e.g. `London`, `40.71,-74.00`)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) to view the app.

## Build

```bash
npm run build
```

## API Note

- **Current weather** works on all Weatherstack plans.
- **Historical weather** requires the Standard plan or higher.
- **Marine weather** uses lat/lon coordinates; the app resolves city names to coords automatically when needed.
