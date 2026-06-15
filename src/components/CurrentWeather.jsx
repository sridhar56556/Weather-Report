import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'
import { describeCode } from '../services/weatherCodes'

function AnimatedNumber({ value, suffix = '' }) {
  // Simple count-up using a CSS-free spring feel via key remount.
  return (
    <motion.span
      key={value}
      initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      transition={{ type: 'spring', stiffness: 120, damping: 14 }}
    >
      {Math.round(value)}
      {suffix}
    </motion.span>
  )
}

export default function CurrentWeather({ place, current, unitC = true, source = 'search' }) {
  const info = describeCode(current.weather_code)
  const isDay = current.is_day === 1

  const badge =
    source === 'gps'
      ? { text: '📍 Your location', cls: 'badge-gps' }
      : source === 'default'
      ? { text: '⭐ Default city', cls: 'badge-default' }
      : { text: '🔍 Search result', cls: 'badge-search' }

  return (
    <motion.section
      className="current glass"
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 90, damping: 16 }}
    >
      <div className="current-head">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15 }}
        >
          <motion.span
            className={`loc-badge ${badge.cls}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, type: 'spring', stiffness: 200, damping: 14 }}
          >
            {badge.text}
          </motion.span>
          <h1 className="place">{place.name}</h1>
          <p className="place-sub">
            {[place.admin1, place.country].filter(Boolean).join(', ')}
          </p>
        </motion.div>
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          style={{ filter: 'drop-shadow(0 12px 24px rgba(0,0,0,0.3))' }}
        >
          <WeatherIcon type={info.icon} isDay={isDay} size={120} />
        </motion.div>
      </div>

      <div className="temp-block">
        <div className="big-temp">
          <AnimatedNumber value={current.temperature_2m} suffix="°" />
        </div>
        <motion.div
          className="condition"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span>{info.label}</span>
          <span className="feels">
            Feels like {Math.round(current.apparent_temperature)}°
          </span>
        </motion.div>
      </div>
    </motion.section>
  )
}
