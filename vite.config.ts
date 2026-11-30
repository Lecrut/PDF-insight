import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

/**
 * Base path for GitHub Pages (https://<user>.github.io/<repo>/).
 * Priority: VITE_BASE_PATH > repo name from GITHUB_REPOSITORY (CI) > '/' (local).
 */
function resolveBase(): string {
  const explicit = process.env.VITE_BASE_PATH
  if (explicit) return explicit.endsWith('/') ? explicit : `${explicit}/`

  const repo = process.env.GITHUB_REPOSITORY?.split('/')[1]
  return repo ? `/${repo}/` : '/'
}

// https://vite.dev/config/
export default defineConfig({
  base: resolveBase(),
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    rolldownOptions: {
      output: {
        // Separate long-lived vendor chunks (better caching, smaller app chunk).
        codeSplitting: {
          groups: [
            { name: 'vendor-mui', test: /node_modules[\\/].*(@mui|@emotion)/ },
            { name: 'vendor-react', test: /node_modules[\\/].*(react|react-dom|scheduler)[\\/]/ },
          ],
        },
      },
    },
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.{ts,tsx}'],
  },
})
