import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react()],
    server: {
      port: 3000,
      proxy: {
        '/api/usuarios':      { target: env.VITE_PROXY_USERS || 'http://localhost:3001', changeOrigin: true },
        '/api/reservas':      { target: env.VITE_PROXY_RESERVATIONS || 'http://localhost:3002', changeOrigin: true },
        '/api/personas':      { target: env.VITE_PROXY_PERSON || 'http://localhost:3003', changeOrigin: true },
        '/api/clinica':       { target: env.VITE_PROXY_CLINIC || 'http://localhost:3004', changeOrigin: true },
        '/api/nutricion':     { target: env.VITE_PROXY_NUTRITION || 'http://localhost:3005', changeOrigin: true },
        '/api/entrenamiento': { target: env.VITE_PROXY_TRAINING || 'http://localhost:3006', changeOrigin: true },
        '/api/ia':            { target: env.VITE_PROXY_AI || 'http://localhost:3007', changeOrigin: true },
      }
    }
  }
})
