import { useEffect, useState, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import AnimatedBackground from './components/AnimatedBackground'
import SearchBar from './components/SearchBar'
import CurrentWeather from './components/CurrentWeather'
import Stats from './components/Stats'
import HourlyForecast from './components/HourlyForecast'
import DailyForecast from './components/DailyForecast'
import Loader from './components/Loader'
import {
  fetchForecast,
  reverseGeocode,
  nextHours,
} from './services/weatherApi'
import { describeCode } from './services/weatherCodes'

const DEFAULT_CITY = {
  name: 'Hyderabad',
  country: 'India',
  admin1: 'Telangana',
  latitude: 17.385,
  longitude: 78.4867,
}

export default function App() {
  const [place, setPlace] = useState(null)
  const [data, setData] = useState(null)
  const [hours, setHours] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // `source` marks where this place came from: 'gps' | 'search' | 'default'.
  const load = useCallback(async (city, source = 'search') => {
    setLoading(true)
    setError(null)
    try {
      const forecast = await fetchForecast(city.latitude, city.longitude)
      setData(forecast)
      setHours(nextHours(forecast.hourly, forecast.current.time, 24))
      setPlace({ ...city, source })
    } catch (e) {
      setError('Could not load weather. Check your connection and try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  // Try the user's real location; fall back to a city if denied/unsupported.
  const locate = useCallback(
    ({ fallback = null, silent = false } = {}) => {
      if (!navigator.geolocation) {
        if (!silent) setError('Geolocation is not supported by your browser.')
        if (fallback) load(fallback)
        return
      }
      setLoading(true)
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          const { latitude, longitude } = pos.coords
          const city = await reverseGeocode(latitude, longitude)
          load(city, 'gps')
        },
        () => {
          if (!silent) setError('Location permission denied.')
          if (fallback) load(fallback, 'default')
          else setLoading(false)
        },
        { timeout: 10000 }
      )
    },
    [load]
  )

  // Initial load: ask for the user's location, fall back to the default city.
  useEffect(() => {
    locate({ fallback: DEFAULT_CITY, silent: true })
  }, [locate])

  const theme = data ? describeCode(data.current.weather_code).theme : 'clear'
  const isDay = data ? data.current.is_day === 1 : true
  const today = data?.daily
    ? {
        sunrise: data.daily.sunrise?.[0],
        sunset: data.daily.sunset?.[0],
        precipitation_probability_max: data.daily.precipitation_probability_max?.[0],
      }
    : null

  return (
    <div className="app">
      <AnimatedBackground theme={theme} isDay={isDay} />

      <main className="container">
        <motion.header
          className="brand"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="brand-mark">☀︎</span>
          <span className="brand-name">Aurora</span>
        </motion.header>

        <SearchBar onSelect={load} onLocate={locate} />

        <AnimatePresence>
          {error && (
            <motion.div
              className="error"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
            >
              {error}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {loading ? (
            <Loader key="loader" />
          ) : data && place ? (
            <motion.div
              key={place.name + place.latitude}
              className="content"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <CurrentWeather place={place} current={data.current} source={place.source} />
              <Stats current={data.current} today={today} />
              <HourlyForecast hours={hours} />
              <DailyForecast daily={data.daily} />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <motion.footer
          className="foot"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ delay: 0.6 }}
        >
          Data by WeatherAPI.com · Built with React + Framer Motion
        </motion.footer>
      </main>
    </div>
  )
}
