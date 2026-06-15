// WeatherAPI.com — real-time weather. Requires an API key.
// The key lives in .env as VITE_WEATHER_API_KEY (never hard-code it here).
// Docs: https://www.weatherapi.com/docs/

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY
const BASE = 'https://api.weatherapi.com/v1'

if (!API_KEY) {
  // Helpful console hint if the .env key is missing.
  console.warn(
    '[weatherApi] Missing VITE_WEATHER_API_KEY. Add it to your .env file and restart `npm run dev`.'
  )
}

/* ----------------------------------------------------------------------------
 * WeatherAPI uses its own condition codes (1000, 1003, …). The rest of this
 * app already understands WMO codes (used by the icons + background themes),
 * so we translate WeatherAPI codes -> WMO codes here. This keeps every
 * component and weatherCodes.js unchanged.
 * -------------------------------------------------------------------------- */
const TO_WMO = {
  1000: 0,   // Sunny / Clear
  1003: 2,   // Partly cloudy
  1006: 3,   // Cloudy
  1009: 3,   // Overcast
  1030: 45,  // Mist
  1063: 61,  // Patchy rain
  1066: 71,  // Patchy snow
  1069: 66,  // Patchy sleet
  1072: 56,  // Patchy freezing drizzle
  1087: 95,  // Thundery outbreaks
  1114: 73,  // Blowing snow
  1117: 75,  // Blizzard
  1135: 45,  // Fog
  1147: 48,  // Freezing fog
  1150: 51,  // Patchy light drizzle
  1153: 51,  // Light drizzle
  1168: 56,  // Freezing drizzle
  1171: 57,  // Heavy freezing drizzle
  1180: 61,  // Patchy light rain
  1183: 61,  // Light rain
  1186: 63,  // Moderate rain at times
  1189: 63,  // Moderate rain
  1192: 65,  // Heavy rain at times
  1195: 65,  // Heavy rain
  1198: 66,  // Light freezing rain
  1201: 67,  // Moderate/heavy freezing rain
  1204: 66,  // Light sleet
  1207: 67,  // Moderate/heavy sleet
  1210: 71,  // Patchy light snow
  1213: 71,  // Light snow
  1216: 73,  // Patchy moderate snow
  1219: 73,  // Moderate snow
  1222: 75,  // Patchy heavy snow
  1225: 75,  // Heavy snow
  1237: 77,  // Ice pellets
  1240: 80,  // Light rain shower
  1243: 81,  // Moderate/heavy rain shower
  1246: 82,  // Torrential rain shower
  1249: 66,  // Light sleet showers
  1252: 67,  // Moderate/heavy sleet showers
  1255: 85,  // Light snow showers
  1258: 86,  // Moderate/heavy snow showers
  1261: 77,  // Light ice pellet showers
  1264: 77,  // Moderate/heavy ice pellet showers
  1273: 95,  // Patchy light rain w/ thunder
  1276: 96,  // Moderate/heavy rain w/ thunder
  1279: 95,  // Patchy light snow w/ thunder
  1282: 96,  // Moderate/heavy snow w/ thunder
}

const toWmo = (code) => (code in TO_WMO ? TO_WMO[code] : 3)

// "2024-01-01 14:30" -> "2024-01-01T14:30"
const toIso = (s) => (s ? s.replace(' ', 'T') : s)

// "06:12 AM" -> "06:12" (24-hour), combined with a date into an ISO string.
function astroToIso(dateStr, timeStr) {
  if (!dateStr || !timeStr) return null
  const m = timeStr.trim().match(/(\d+):(\d+)\s*(AM|PM)/i)
  if (!m) return `${dateStr}T00:00`
  let h = parseInt(m[1], 10)
  const min = m[2]
  const ap = m[3].toUpperCase()
  if (ap === 'PM' && h !== 12) h += 12
  if (ap === 'AM' && h === 12) h = 0
  return `${dateStr}T${String(h).padStart(2, '0')}:${min}`
}

/** Search cities by name. Returns up to `count` matches. */
export async function searchCities(query, count = 5) {
  if (!query || query.trim().length < 2) return []
  const url = `${BASE}/search.json?key=${API_KEY}&q=${encodeURIComponent(query)}`
  const res = await fetch(url)
  if (!res.ok) throw new Error('City search failed')
  const data = await res.json()
  return (data || []).slice(0, count).map((r) => ({
    id: r.id,
    name: r.name,
    country: r.country,
    admin1: r.region,
    latitude: r.lat,
    longitude: r.lon,
  }))
}

/** Reverse geocode coordinates into a friendly place name. */
export async function reverseGeocode(latitude, longitude) {
  try {
    const url = `${BASE}/current.json?key=${API_KEY}&q=${latitude},${longitude}`
    const res = await fetch(url)
    if (!res.ok) throw new Error()
    const d = await res.json()
    const loc = d.location || {}
    return {
      name: loc.name || 'My location',
      country: loc.country || '',
      admin1: loc.region || '',
      latitude,
      longitude,
    }
  } catch {
    return { name: 'My location', country: '', admin1: '', latitude, longitude }
  }
}

/**
 * Fetch current + hourly + daily forecast for a coordinate.
 * Returns data in the SAME shape the app's components expect
 * (mirrors the Open-Meteo layout), so nothing downstream changes.
 */
export async function fetchForecast(latitude, longitude) {
  const url = `${BASE}/forecast.json?key=${API_KEY}&q=${latitude},${longitude}&days=7&aqi=no&alerts=no`
  const res = await fetch(url)
  if (!res.ok) throw new Error('Forecast fetch failed')
  const d = await res.json()

  const cur = d.current
  const days = d.forecast.forecastday

  // Current — floor "now" to the hour so the hourly strip starts at "Now".
  const localIso = toIso(d.location.localtime) // "2024-01-01T14:30"
  const currentTime = `${localIso.slice(0, 13)}:00` // "2024-01-01T14:00"

  const current = {
    time: currentTime,
    temperature_2m: cur.temp_c,
    apparent_temperature: cur.feelslike_c,
    relative_humidity_2m: cur.humidity,
    weather_code: toWmo(cur.condition.code),
    wind_speed_10m: cur.wind_kph,
    is_day: cur.is_day, // already 1 / 0
    surface_pressure: cur.pressure_mb,
  }

  // Hourly — flatten all 7 days into continuous arrays.
  const hourly = { time: [], temperature_2m: [], weather_code: [], is_day: [] }
  days.forEach((day) => {
    day.hour.forEach((h) => {
      hourly.time.push(toIso(h.time))
      hourly.temperature_2m.push(h.temp_c)
      hourly.weather_code.push(toWmo(h.condition.code))
      hourly.is_day.push(h.is_day)
    })
  })

  // Daily.
  const daily = {
    time: [],
    weather_code: [],
    temperature_2m_max: [],
    temperature_2m_min: [],
    sunrise: [],
    sunset: [],
    precipitation_probability_max: [],
    wind_speed_10m_max: [],
  }
  days.forEach((day) => {
    daily.time.push(day.date)
    daily.weather_code.push(toWmo(day.day.condition.code))
    daily.temperature_2m_max.push(day.day.maxtemp_c)
    daily.temperature_2m_min.push(day.day.mintemp_c)
    daily.sunrise.push(astroToIso(day.date, day.astro.sunrise))
    daily.sunset.push(astroToIso(day.date, day.astro.sunset))
    daily.precipitation_probability_max.push(day.day.daily_chance_of_rain)
    daily.wind_speed_10m_max.push(day.day.maxwind_kph)
  })

  return { current, hourly, daily }
}

/** Convenience: get the next 24 hours from now. */
export function nextHours(hourly, fromIso, count = 24) {
  if (!hourly?.time) return []
  let start = hourly.time.findIndex((t) => t >= fromIso)
  if (start === -1) start = 0
  const slice = []
  for (let i = start; i < start + count && i < hourly.time.length; i++) {
    slice.push({
      time: hourly.time[i],
      temp: hourly.temperature_2m[i],
      code: hourly.weather_code[i],
      isDay: hourly.is_day[i] === 1,
    })
  }
  return slice
}
