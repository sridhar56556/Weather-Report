import { motion } from 'framer-motion'

// Animated SVG weather icons. Each shape loops a subtle motion.
export default function WeatherIcon({ type = 'clear', isDay = true, size = 96 }) {
  const sun = isDay ? '#ffd86b' : '#cfd8ff'
  const moon = '#e7ecff'

  const Sun = (
    <motion.g
      animate={{ rotate: 360 }}
      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      style={{ transformOrigin: '32px 32px' }}
    >
      <circle cx="32" cy="32" r="12" fill={sun} />
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.rect
          key={i}
          x="31"
          y="6"
          width="2"
          height="7"
          rx="1"
          fill={sun}
          transform={`rotate(${i * 45} 32 32)`}
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2, repeat: Infinity, delay: i * 0.12 }}
        />
      ))}
    </motion.g>
  )

  const Moon = (
    <motion.path
      d="M40 20a16 16 0 1 0 8 22 13 13 0 0 1-8-22z"
      fill={moon}
      animate={{ rotate: [-4, 4, -4] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      style={{ transformOrigin: '32px 32px' }}
    />
  )

  const Cloud = (key = '', fill = '#eef3ff', delay = 0) => (
    <motion.path
      key={key}
      d="M22 44a10 10 0 0 1 1-20 13 13 0 0 1 24 3 8 8 0 0 1-2 17z"
      fill={fill}
      animate={{ x: [0, 3, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay }}
    />
  )

  const Drops = (color = '#7fd3ff', count = 3) =>
    Array.from({ length: count }).map((_, i) => (
      <motion.line
        key={i}
        x1={22 + i * 9}
        y1="48"
        x2={20 + i * 9}
        y2="56"
        stroke={color}
        strokeWidth="2.5"
        strokeLinecap="round"
        animate={{ y: [0, 8], opacity: [0, 1, 0] }}
        transition={{ duration: 1, repeat: Infinity, delay: i * 0.25 }}
      />
    ))

  const Flakes = (count = 4) =>
    Array.from({ length: count }).map((_, i) => (
      <motion.circle
        key={i}
        cx={20 + i * 7}
        cy="50"
        r="2"
        fill="#eaf4ff"
        animate={{ y: [0, 10], opacity: [0, 1, 0] }}
        transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.2 }}
      />
    ))

  const Bolt = (
    <motion.path
      d="M34 44l-8 11h6l-3 9 11-14h-6z"
      fill="#ffe05a"
      animate={{ opacity: [0, 1, 0.2, 1, 0] }}
      transition={{ duration: 1.8, repeat: Infinity, repeatDelay: 0.6 }}
    />
  )

  let content = null
  switch (type) {
    case 'clear':
      content = isDay ? Sun : Moon
      break
    case 'partly':
      content = (
        <>
          <g transform="translate(8 -6) scale(0.8)">{isDay ? Sun : Moon}</g>
          {Cloud('c', '#f3f7ff', 0)}
        </>
      )
      break
    case 'cloudy':
      content = (
        <>
          {Cloud('c1', '#cfd9ec', 0.5)}
          <g transform="translate(-6 4)">{Cloud('c2', '#eef3ff', 0)}</g>
        </>
      )
      break
    case 'fog':
      content = (
        <>
          {Cloud('c', '#dfe6f2', 0)}
          {[0, 1, 2].map((i) => (
            <motion.line
              key={i}
              x1="16"
              y1={50 + i * 5}
              x2="48"
              y2={50 + i * 5}
              stroke="#cfd8e8"
              strokeWidth="2.5"
              strokeLinecap="round"
              animate={{ x: [-3, 3, -3], opacity: [0.4, 0.9, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, delay: i * 0.3 }}
            />
          ))}
        </>
      )
      break
    case 'rain':
      content = (
        <>
          {Cloud('c', '#d7e0f0', 0)}
          {Drops('#7fd3ff', 3)}
        </>
      )
      break
    case 'snow':
      content = (
        <>
          {Cloud('c', '#e3eaf6', 0)}
          {Flakes(4)}
        </>
      )
      break
    case 'storm':
      content = (
        <>
          {Cloud('c', '#aeb8d0', 0)}
          {Bolt}
          {Drops('#9fb4ff', 2)}
        </>
      )
      break
    default:
      content = Cloud('c')
  }

  return (
    <motion.svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      initial={{ scale: 0.6, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 180, damping: 14 }}
    >
      {content}
    </motion.svg>
  )
}
