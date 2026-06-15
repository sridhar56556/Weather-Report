import { motion } from 'framer-motion'
import { THEME_GRADIENTS } from '../services/weatherCodes'

// Deterministic pseudo-random so particles don't reshuffle every render.
function rand(seed) {
  const x = Math.sin(seed * 99.13) * 10000
  return x - Math.floor(x)
}

export default function AnimatedBackground({ theme = 'clear', isDay = true }) {
  const palette = (THEME_GRADIENTS[theme] || THEME_GRADIENTS.clear)[isDay ? 'day' : 'night']
  const gradient = `linear-gradient(160deg, ${palette[0]} 0%, ${palette[1]} 55%, ${palette[2]} 100%)`

  return (
    <div className="bg-layer" aria-hidden="true">
      <motion.div
        className="bg-gradient"
        animate={{ background: gradient }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        style={{ background: gradient }}
      />

      {/* Sun / moon glow */}
      <motion.div
        className="glow"
        style={{
          background: isDay
            ? 'radial-gradient(circle, rgba(255,230,150,0.55), transparent 60%)'
            : 'radial-gradient(circle, rgba(180,200,255,0.35), transparent 60%)',
        }}
        animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Floating aurora mesh blobs — soft drifting color clouds */}
      {[0, 1, 2].map((i) => (
        <motion.div
          key={`blob-${i}`}
          className={`aurora-blob blob-${i}`}
          animate={{
            x: [0, 40 * (rand(i) - 0.5) * 4, 0],
            y: [0, 40 * (rand(i + 4) - 0.5) * 4, 0],
            scale: [1, 1.15, 1],
          }}
          transition={{
            duration: 16 + rand(i) * 10,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 1.5,
          }}
        />
      ))}

      {/* Stars at night */}
      {!isDay &&
        Array.from({ length: 40 }).map((_, i) => (
          <motion.span
            key={`star-${i}`}
            className="star"
            style={{ left: `${rand(i + 1) * 100}%`, top: `${rand(i + 50) * 70}%` }}
            animate={{ opacity: [0.15, 1, 0.15] }}
            transition={{ duration: 2 + rand(i) * 3, repeat: Infinity, delay: rand(i + 7) * 4 }}
          />
        ))}

      {/* Drifting clouds for cloudy / fog / storm / rain */}
      {['clouds', 'fog', 'rain', 'storm', 'snow'].includes(theme) &&
        Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`cloud-${i}`}
            className="drift-cloud"
            style={{
              top: `${10 + rand(i + 3) * 45}%`,
              width: `${160 + rand(i) * 160}px`,
              height: `${60 + rand(i + 2) * 40}px`,
              opacity: 0.12 + rand(i + 9) * 0.18,
            }}
            initial={{ x: '-30vw' }}
            animate={{ x: '120vw' }}
            transition={{
              duration: 40 + rand(i + 5) * 40,
              repeat: Infinity,
              ease: 'linear',
              delay: -rand(i) * 40,
            }}
          />
        ))}

      {/* Rain */}
      {(theme === 'rain' || theme === 'storm') &&
        Array.from({ length: 70 }).map((_, i) => (
          <motion.span
            key={`rain-${i}`}
            className="rain-drop"
            style={{ left: `${rand(i) * 100}%` }}
            initial={{ y: '-10vh' }}
            animate={{ y: '110vh' }}
            transition={{
              duration: 0.6 + rand(i + 4) * 0.5,
              repeat: Infinity,
              ease: 'linear',
              delay: rand(i + 11) * 2,
            }}
          />
        ))}

      {/* Snow */}
      {theme === 'snow' &&
        Array.from({ length: 60 }).map((_, i) => (
          <motion.span
            key={`snow-${i}`}
            className="snow-flake"
            style={{ left: `${rand(i) * 100}%`, width: 4 + rand(i) * 5, height: 4 + rand(i) * 5 }}
            initial={{ y: '-10vh' }}
            animate={{ y: '110vh', x: [0, 20 * (rand(i) - 0.5) * 4, 0] }}
            transition={{
              duration: 6 + rand(i + 2) * 6,
              repeat: Infinity,
              ease: 'linear',
              delay: rand(i + 8) * 5,
            }}
          />
        ))}

      {/* Lightning flash */}
      {theme === 'storm' && (
        <motion.div
          className="lightning"
          animate={{ opacity: [0, 0, 0.6, 0, 0.3, 0] }}
          transition={{ duration: 4, repeat: Infinity, times: [0, 0.6, 0.63, 0.66, 0.7, 0.75] }}
        />
      )}
    </div>
  )
}
