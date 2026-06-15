import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'
import { describeCode } from '../services/weatherCodes'

export default function DailyForecast({ daily }) {
  if (!daily?.time?.length) return null

  // Range across the week to size the temp bars.
  const allMin = Math.min(...daily.temperature_2m_min)
  const allMax = Math.max(...daily.temperature_2m_max)
  const span = Math.max(1, allMax - allMin)

  return (
    <motion.section
      className="daily glass"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
    >
      <h2 className="section-title">7-day forecast</h2>
      <div className="daily-list">
        {daily.time.map((t, i) => {
          const info = describeCode(daily.weather_code[i])
          const min = daily.temperature_2m_min[i]
          const max = daily.temperature_2m_max[i]
          const left = ((min - allMin) / span) * 100
          const width = ((max - min) / span) * 100
          const day =
            i === 0
              ? 'Today'
              : new Date(t).toLocaleDateString([], { weekday: 'short' })
          return (
            <motion.div
              key={t}
              className="day-row"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.05 * i }}
              whileHover={{ x: 4 }}
            >
              <span className="day-name">{day}</span>
              <WeatherIcon type={info.icon} isDay size={36} />
              <span className="day-min">{Math.round(min)}°</span>
              <div className="bar-track">
                <motion.div
                  className="bar-fill"
                  initial={{ width: 0, marginLeft: `${left}%` }}
                  animate={{ width: `${width}%`, marginLeft: `${left}%` }}
                  transition={{ delay: 0.2 + i * 0.05, duration: 0.6, ease: 'easeOut' }}
                />
              </div>
              <span className="day-max">{Math.round(max)}°</span>
            </motion.div>
          )
        })}
      </div>
    </motion.section>
  )
}
