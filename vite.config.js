import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:"/ https://github.com/BTirumalarao/Food-Ordering-Web-Application-Project.git /",
  plugins: [react()],
})
