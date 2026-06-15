import { motion } from 'framer-motion'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 120, damping: 14 } },
}

function Stat({ icon, label, value }) {
  return (
    <motion.div className="stat glass" variants={item} whileHover={{ y: -4 }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-body">
        <span className="stat-value">{value}</span>
        <span className="stat-label">{label}</span>
      </div>
    </motion.div>
  )
}

export default function Stats({ current, today }) {
  return (
    <motion.div className="stats-grid" variants={container} initial="hidden" animate="show">
      <Stat icon="💧" label="Humidity" value={`${current.relative_humidity_2m}%`} />
      <Stat icon="🌬️" label="Wind" value={`${Math.round(current.wind_speed_10m)} km/h`} />
      <Stat icon="🌡️" label="Pressure" value={`${Math.round(current.surface_pressure)} hPa`} />
      <Stat
        icon="🌧️"
        label="Rain chance"
        value={`${today?.precipitation_probability_max ?? 0}%`}
      />
      <Stat icon="🌅" label="Sunrise" value={fmtTime(today?.sunrise)} />
      <Stat icon="🌇" label="Sunset" value={fmtTime(today?.sunset)} />
    </motion.div>
  )
}

function fmtTime(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}
