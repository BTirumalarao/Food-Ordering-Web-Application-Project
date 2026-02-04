import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  base:"/Food-Ordering-Web-Application-Project/",
   plugins: [react()],
})
