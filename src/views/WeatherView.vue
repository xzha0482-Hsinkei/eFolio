<template>
  <section style="max-width:720px;margin:40px auto;font-family:system-ui,Segoe UI,Roboto">
    <h1>Weather Check</h1>

    <div style="display:flex;gap:8px;margin:12px 0">
      <input
        v-model="city"
        type="text"
        placeholder="Enter city (e.g., Melbourne)"
        style="flex:1;padding:8px 10px;border:1px solid #ddd;border-radius:8px"
      />
      <button
        @click="searchByCity"
        :disabled="loading || !city"
        style="padding:8px 12px;border:1px solid #ddd;border-radius:8px"
      >
        {{ loading ? 'Searching…' : 'Search' }}
      </button>
    </div>

    <main>
      <div v-if="weatherData" style="padding:12px;border:1px solid #eee;border-radius:8px">
        <h2>{{ weatherData.name }}, {{ weatherData.sys.country }}</h2>
        <div style="display:flex;align-items:center;gap:12px;margin-top:8px">
          <img :src="iconUrl" alt="Weather Icon" width="60" height="60" />
          <div>
            <p style="margin:0">{{ temperature }} °C</p>
            <span style="color:#555">{{ weatherData.weather[0].description }}</span>
          </div>
        </div>
      </div>
    </main>

    <p v-if="error" style="margin-top:10px;color:#c00">Error: {{ error }}</p>
  </section>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const API_KEY = import.meta.env.VITE_OWM_API_KEY // put your OpenWeather API key in .env.local
const city = ref('')
const weatherData = ref(null)
const loading = ref(false)
const error = ref('')

// Convert Kelvin → Celsius to match the brief’s example
const temperature = computed(() => {
  if (!weatherData.value) return null
  const k = weatherData.value.main?.temp
  return typeof k === 'number' ? Math.round(k - 273.15) : null
})

const iconUrl = computed(() => {
  if (!weatherData.value) return null
  const icon = weatherData.value.weather?.[0]?.icon
  return icon ? `https://openweathermap.org/img/w/${icon}.png` : null
})

async function searchByCity () {
  if (!API_KEY) {
    error.value = 'Missing API key. Define VITE_OWM_API_KEY in .env.local.'
    return
  }
  loading.value = true
  error.value = ''
  weatherData.value = null
  try {
    // Using default units (Kelvin) to demonstrate computed conversion; alternatively add &units=metric
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city.value)}&appid=${API_KEY}`
    const { data } = await axios.get(url, { timeout: 10000 })
    weatherData.value = data
  } catch (e) {
    console.error(e)
    error.value = 'Failed to fetch weather. Check city name or API key.'
  } finally {
    loading.value = false
  }
}

// Optional: fetch by current location on mount (can remove if not needed)
onMounted(async () => {
  try {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(async ({ coords }) => {
        if (!API_KEY) return
        loading.value = true
        error.value = ''
        try {
          const url = `https://api.openweathermap.org/data/2.5/weather?lat=${coords.latitude}&lon=${coords.longitude}&appid=${API_KEY}`
          const { data } = await axios.get(url, { timeout: 10000 })
          weatherData.value = data
          city.value = `${data.name}`
        } catch (_) {
          /* silent */
        } finally {
          loading.value = false
        }
      })
    }
  } catch (_) {
    /* ignore */
  }
})
</script>
