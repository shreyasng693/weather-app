const API_KEY = '36a1abd333d6f7b58fd22e1702519ea1';
const BASE_URL = 'https://api.weatherstack.com';

export interface Location {
  name: string;
  country: string;
  region: string;
  lat: string;
  lon: string;
  timezone_id: string;
  localtime: string;
  localtime_epoch: number;
  utc_offset: string;
}

export interface CurrentWeather {
  observation_time: string;
  temperature: number;
  weather_code: number;
  weather_icons: string[];
  weather_descriptions: string[];
  wind_speed: number;
  wind_degree: number;
  wind_dir: string;
  pressure: number;
  precip: number;
  humidity: number;
  cloudcover: number;
  feelslike: number;
  uv_index: number;
  visibility: number;
  astro?: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number;
  };
}

export interface CurrentResponse {
  request?: { type: string; query: string; language: string; unit: string };
  location: Location;
  current: CurrentWeather;
}

export interface HistoricalDay {
  date: string;
  date_epoch: number;
  mintemp: number;
  maxtemp: number;
  avgtemp: number;
  totalsnow: number;
  sunhour: number;
  uv_index: number;
  astro?: {
    sunrise: string;
    sunset: string;
    moonrise: string;
    moonset: string;
    moon_phase: string;
    moon_illumination: number;
  };
}

export interface HistoricalResponse {
  request?: { type: string; query: string; language: string; unit: string };
  location: Location;
  current?: CurrentWeather;
  historical?: Record<string, HistoricalDay>;
}

export interface MarineData {
  wave_height_m: number;
  wave_direction: string;
  wave_period_secs: number;
  water_temp_c: number;
}

export interface MarineResponse {
  request?: { type: string; query: string };
  location: Location;
  current?: MarineData & Partial<CurrentWeather>;
}

export interface ApiError {
  success: false;
  error: { code: number; type: string; info: string };
}

function buildUrl(endpoint: string, params: Record<string, string | number | undefined>): string {
  const searchParams = new URLSearchParams({
    access_key: API_KEY,
    units: 'm',
    ...Object.fromEntries(
      Object.entries(params).filter(([, v]) => v !== undefined && v !== '') as [string, string][]
    ),
  });
  return `${BASE_URL}/${endpoint}?${searchParams.toString()}`;
}

export async function fetchCurrentWeather(query: string): Promise<CurrentResponse | ApiError> {
  const url = buildUrl('current', { query });
  const res = await fetch(url);
  return res.json() as Promise<CurrentResponse | ApiError>;
}

export async function fetchHistoricalWeather(
  query: string,
  historicalDate: string
): Promise<HistoricalResponse | ApiError> {
  const url = buildUrl('historical', { query, historical_date: historicalDate });
  const res = await fetch(url);
  return res.json() as Promise<HistoricalResponse | ApiError>;
}

export async function fetchMarineWeather(query: string): Promise<MarineResponse | ApiError> {
  const url = buildUrl('marine', { query });
  const res = await fetch(url);
  return res.json() as Promise<MarineResponse | ApiError>;
}
