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
  // 개발 서버 접속 주소: http://127.0.0.1:5173 (데모 /, 문서 /docs/)
  // 문서 서버(5174)는 내부용이므로 브라우저에서 직접 열지 않음
  server: {
    host: '127.0.0.1', // IP 고정 (localhost가 IPv6(::1)로 해석되는 문제 방지)
    port: 5173,
    strictPort: true, // 포트가 사용 중이면 다른 번호로 넘어가지 않고 멈춤
    proxy: {
      // /docs 요청은 VitePress 개발 서버(5174)로 전달 → 주소 하나(5173)로 데모와 문서를 함께 확인
      '/docs': {
        target: 'http://127.0.0.1:5174',
        ws: true, // 문서 자동 새로고침(HMR) 웹소켓 연결도 함께 전달
      },
    },
  },
})
