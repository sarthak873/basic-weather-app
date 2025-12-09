import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/WeatherApp/',  // 👈 ADD THIS LINE
  plugins: [react()],
})
