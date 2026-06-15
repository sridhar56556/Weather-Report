// WMO weather interpretation codes -> label, icon key, and theme.
// https://open-meteo.com/en/docs

const MAP = {
  0:  { label: 'Clear sky',          icon: 'clear',    theme: 'clear' },
  1:  { label: 'Mainly clear',       icon: 'clear',    theme: 'clear' },
  2:  { label: 'Partly cloudy',      icon: 'partly',   theme: 'clouds' },
  3:  { label: 'Overcast',           icon: 'cloudy',   theme: 'clouds' },
  45: { label: 'Fog',                icon: 'fog',      theme: 'fog' },
  48: { label: 'Rime fog',           icon: 'fog',      theme: 'fog' },
  51: { label: 'Light drizzle',      icon: 'rain',     theme: 'rain' },
  53: { label: 'Drizzle',            icon: 'rain',     theme: 'rain' },
  55: { label: 'Dense drizzle',      icon: 'rain',     theme: 'rain' },
  56: { label: 'Freezing drizzle',   icon: 'rain',     theme: 'rain' },
  57: { label: 'Freezing drizzle',   icon: 'rain',     theme: 'rain' },
  61: { label: 'Light rain',         icon: 'rain',     theme: 'rain' },
  63: { label: 'Rain',               icon: 'rain',     theme: 'rain' },
  65: { label: 'Heavy rain',         icon: 'rain',     theme: 'rain' },
  66: { label: 'Freezing rain',      icon: 'rain',     theme: 'rain' },
  67: { label: 'Freezing rain',      icon: 'rain',     theme: 'rain' },
  71: { label: 'Light snow',         icon: 'snow',     theme: 'snow' },
  73: { label: 'Snow',               icon: 'snow',     theme: 'snow' },
  75: { label: 'Heavy snow',         icon: 'snow',     theme: 'snow' },
  77: { label: 'Snow grains',        icon: 'snow',     theme: 'snow' },
  80: { label: 'Rain showers',       icon: 'rain',     theme: 'rain' },
  81: { label: 'Rain showers',       icon: 'rain',     theme: 'rain' },
  82: { label: 'Violent showers',    icon: 'rain',     theme: 'rain' },
  85: { label: 'Snow showers',       icon: 'snow',     theme: 'snow' },
  86: { label: 'Snow showers',       icon: 'snow',     theme: 'snow' },
  95: { label: 'Thunderstorm',       icon: 'storm',    theme: 'storm' },
  96: { label: 'Storm w/ hail',      icon: 'storm',    theme: 'storm' },
  99: { label: 'Storm w/ hail',      icon: 'storm',    theme: 'storm' },
}

export function describeCode(code) {
  return MAP[code] || { label: 'Unknown', icon: 'cloudy', theme: 'clouds' }
}

// Background gradients per theme, day & night variants.
export const THEME_GRADIENTS = {
  clear:  { day: ['#2b7bff', '#6cb6ff', '#bfe0ff'], night: ['#0b1026', '#1b2a5e', '#33408c'] },
  clouds: { day: ['#5b7da6', '#8aa6c4', '#c3d2e0'], night: ['#10131f', '#2a3142', '#454f6b'] },
  rain:   { day: ['#3a5a78', '#5e7d96', '#8aa1b3'], night: ['#0a0f1c', '#1d2740', '#2f3c5c'] },
  snow:   { day: ['#7b94b5', '#a9bdd6', '#e4eefb'], night: ['#1a2233', '#2c3950', '#4a5a78'] },
  storm:  { day: ['#2b2f45', '#454b6b', '#5d6488'], night: ['#070912', '#161a2e', '#2a2f4d'] },
  fog:    { day: ['#7d8a99', '#9faab8', '#cdd6e0'], night: ['#191e28', '#2b313d', '#454d5b'] },
}
