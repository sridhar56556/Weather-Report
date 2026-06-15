import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { searchCities } from '../services/weatherApi'

export default function SearchBar({ onSelect, onLocate }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState([])
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const boxRef = useRef(null)

  // Debounced city search
  useEffect(() => {
    if (query.trim().length < 2) {
      setResults([])
      return
    }
    setLoading(true)
    const t = setTimeout(async () => {
      try {
        const r = await searchCities(query)
        setResults(r)
        setOpen(true)
      } catch {
        setResults([])
      } finally {
        setLoading(false)
      }
    }, 350)
    return () => clearTimeout(t)
  }, [query])

  // Close dropdown on outside click
  useEffect(() => {
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const pick = (city) => {
    setQuery(`${city.name}${city.country ? ', ' + city.country : ''}`)
    setOpen(false)
    onSelect(city)
  }

  return (
    <motion.div
      ref={boxRef}
      className="search"
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 140, damping: 16, delay: 0.1 }}
    >
      <div className="search-row">
        <div className="search-field">
          <svg className="search-icon" viewBox="0 0 24 24" width="18" height="18">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              d="M21 21l-4.3-4.3M11 19a8 8 0 1 1 0-16 8 8 0 0 1 0 16z"
            />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => results.length && setOpen(true)}
            placeholder="Search any city…"
            aria-label="Search city"
          />
          {loading && <span className="spinner" />}
        </div>

        <motion.button
          className="locate-btn"
          onClick={onLocate}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          title="Use my location"
          aria-label="Use my location"
        >
          <svg viewBox="0 0 24 24" width="20" height="20">
            <path
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 2v3m0 14v3m10-10h-3M5 12H2m17 0a7 7 0 1 1-14 0 7 7 0 0 1 14 0z"
            />
          </svg>
        </motion.button>
      </div>

      <AnimatePresence>
        {open && results.length > 0 && (
          <motion.ul
            className="results"
            initial={{ opacity: 0, y: -8, scaleY: 0.9 }}
            animate={{ opacity: 1, y: 0, scaleY: 1 }}
            exit={{ opacity: 0, y: -8, scaleY: 0.9 }}
            transition={{ duration: 0.18 }}
          >
            {results.map((c, i) => (
              <motion.li
                key={c.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => pick(c)}
              >
                <span className="r-name">{c.name}</span>
                <span className="r-sub">
                  {[c.admin1, c.country].filter(Boolean).join(', ')}
                </span>
              </motion.li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
