import { defineConfig, loadEnv } from 'vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'REACT_APP_')
  return {
    base: mode === "pages" ? "/riesgo-fami/" : "/",
    define: Object.fromEntries(['REACT_APP_ADMIN_API_URL', 'REACT_APP_ADMIN_URL']
      .map(key => ['process.env.' + key, JSON.stringify(env[key] ?? '')])),
    esbuild: { jsx: 'automatic' },
    build: { outDir: 'build' },
    server: { port: 3000 },
    test: { globals: true, environment: 'jsdom', setupFiles: ['./src/setupTests.js'] }
  }
})
