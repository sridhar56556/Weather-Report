import { motion } from 'framer-motion'
import WeatherIcon from './WeatherIcon'
import { describeCode } from '../services/weatherCodes'

export default function HourlyForecast({ hours }) {
  if (!hours?.length) return null
  return (
    <motion.section
      className="hourly glass"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
    >
      <h2 className="section-title">Next 24 hours</h2>
      <div className="hourly-scroll">
        {hours.map((h, i) => {
          const info = describeCode(h.code)
          const d = new Date(h.time)
          const label = i === 0 ? 'Now' : d.toLocaleTimeString([], { hour: '2-digit' })
          return (
            <motion.div
              key={h.time}
              className="hour-cell"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.03 }}
              whileHover={{ y: -6, scale: 1.05 }}
            >
              <span className="hour-time">{label}</span>
              <WeatherIcon type={info.icon} isDay={h.isDay} size={42} />
              <span className="hour-temp">{Math.round(h.temp)}°</span>
            </motion.div>
          )
        })}
      </div>
    </motion.section>
  )
}
