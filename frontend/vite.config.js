import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
// 一套源码出两种产物：
//   npm run build       → dist       连真实后端（VITE_API_MODE=live，默认）
//   npm run build:demo  → dist-demo  纯静态演示（--mode demo，读根目录 .env.demo，VITE_API_MODE=mock）
export default defineConfig(({ mode }) => {
  const envDir = fileURLToPath(new URL('..', import.meta.url))
  const isDemo = mode === 'demo' || loadEnv(mode, envDir).VITE_API_MODE === 'mock'
  const localServer = {
    host: '127.0.0.1',
    port: isDemo ? 3100 : 3180,
    strictPort: true,
    proxy: isDemo ? {} : {
      '/api': { target: 'http://127.0.0.1:8600', changeOrigin: true },
    },
  }
  return {
    base: '/',
    envDir,
    define: { 'import.meta.env.VITE_API_MODE': JSON.stringify(isDemo ? 'mock' : 'live') },
    plugins: [vue()],
    resolve: {
      alias: {
        '@console-api': fileURLToPath(new URL(isDemo ? './src/api/mock/index.js' : './src/api/live/index.js', import.meta.url)),
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    build: {
      outDir: isDemo ? 'dist-demo' : 'dist',
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules/d3')) {
              return 'console-vendor'
            }
          },
        },
      },
    },
    server: localServer,
    preview: localServer,
  }
})
