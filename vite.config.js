import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Backend CORS only allows http://localhost:5173, so always use that port
  server: { port: 5173, strictPort: true },
})
