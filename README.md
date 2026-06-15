# Aurora · Weather 🌦️

A beautiful animated weather app built with **React + Vite + Framer Motion**, powered by **WeatherAPI.com** for real-time weather.

🔗 **Live demo:** https://sridhar56556.github.io/Weather-Report/

## ✨ Features

- 🔍 City search with animated autocomplete
- 📍 Current location weather (with fallback to Hyderabad)
- 🌡️ Real-time current conditions + "feels like"
- ⏱️ Next 24-hour forecast
- 📅 7-day forecast with animated temperature bars
- 📊 Humidity, wind, pressure, rain chance, sunrise & sunset
- 🎨 Live animated backgrounds (rain, snow, clouds, stars, lightning) + aurora glass UI

## 🛠️ Tech Stack

- React 18
- Vite 5
- Framer Motion 11
- WeatherAPI.com

## 🚀 Getting Started

```bash
# install dependencies
npm install

# add your WeatherAPI.com key to a .env file:
#   VITE_WEATHER_API_KEY=your_key_here

# run locally
npm run dev

# build for production
npm run build

# deploy to GitHub Pages
npm run deploy
```

## 🔑 API Key

This app uses [WeatherAPI.com](https://www.weatherapi.com/) (free tier).
Create a `.env` file in the project root:

```
VITE_WEATHER_API_KEY=your_key_here
```

> Note: In any frontend app, the key is bundled into the public build. Use a free/restricted key for client-side projects.

---

Built with ❤️ using React + Framer Motion.
