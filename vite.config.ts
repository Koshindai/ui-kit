import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/* La démonstration : `npm run dev` (rechargement à chaud) ou `./demo.sh`. */
export default defineConfig({
  root: 'demo',
  plugins: [react(), tailwindcss()],
  server: { port: 5180, open: true },
  build: { outDir: '../demo-dist', emptyOutDir: true },
})
