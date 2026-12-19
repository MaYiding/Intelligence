import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

// https://vite.dev/config/
// 一套源码出两种产物：
//   npm run build       → dist       连真实后端（VITE_API_MODE=live，默认）
//   npm run build:demo  → dist-demo  纯静态演示（--mode demo，读根目录 .env.demo，VITE_API_MODE=mock）
export default defineConfig(({ mode }) => ({
  base: '/',
  // 环境变量统一读仓库根目录的 .env（以及 .env.demo）；前端只拿得到 VITE_ 开头的变量
  envDir: fileURLToPath(new URL('..', import.meta.url)),
  plugins: [vue()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  build: {
    outDir: mode === 'demo' ? 'dist-demo' : 'dist',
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
  server: {
    port: 3100,
    // 本地开发时把接口转给本机后端
    proxy: {
      '/api': { target: 'http://127.0.0.1:8600', changeOrigin: true },
    },
  },
}))
