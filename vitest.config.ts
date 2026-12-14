import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

/* Tests de comportement des composants (clavier, rappels, ARIA) : npm test. */
export default defineConfig({
  plugins: [react()],
  test: { environment: 'jsdom', include: ['tests/**/*.test.tsx'], setupFiles: ['tests/setup.ts'] },
})
