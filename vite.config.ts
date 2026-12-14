import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      // /docs 요청은 VitePress 개발 서버(5174)로 전달 → 주소 하나(5173)로 데모와 문서를 함께 확인
      '/docs': {
        target: 'http://localhost:5174',
        ws: true, // 문서 자동 새로고침(HMR) 웹소켓 연결도 함께 전달
      },
    },
  },
})
