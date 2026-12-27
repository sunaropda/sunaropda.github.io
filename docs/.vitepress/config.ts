import { fileURLToPath, URL } from 'node:url'
import { defineConfig, postcssIsolateStyles } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: 'Vue UI Kit',
  description: 'Vue 3 + TypeScript UI 컴포넌트 라이브러리',
  // 문서 사이트는 /docs/ 경로에 배포 (사이트 루트 /는 Vite 데모 화면)
  base: '/docs/',
  // Vite 빌드 결과(dist) 안쪽에 생성 → dist 폴더 하나로 함께 배포
  // 주의: Vite 빌드가 dist를 비우므로 반드시 pnpm build 다음에 실행 (pnpm build:site)
  outDir: '../dist/docs',
  vite: {
    css: {
      preprocessorOptions: {
        // VitePress 내부의 Vite 5는 Sass 레거시 API가 기본값이라 최신 API로 지정
        scss: { api: 'modern-compiler' },
      },
      postcss: {
        // .vp-raw 안쪽에는 VitePress 본문 스타일을 적용하지 않음
        plugins: [postcssIsolateStyles({ includeFiles: [/vp-doc\.css/] })],
      },
    },
    server: {
      host: '127.0.0.1', // IP 고정 (Vite 데모 서버의 프록시 대상과 맞춤)
      // 문서 서버는 8101에서 실행되지만 브라우저는 8100(Vite 프록시)으로 접속
      // → 자동 새로고침(HMR) 연결도 8100을 거치도록 지정
      hmr: { clientPort: 8100 },
    },
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('../../src', import.meta.url)),
      },
    },
  },
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Components', link: '/components/button' },
    ],

    sidebar: [
      {
        text: 'Components',
        items: [
          { text: 'UiAccordion', link: '/components/accordion' },
          { text: 'UiButton', link: '/components/button' },
          { text: 'UiCheckbox', link: '/components/checkbox' },
          { text: 'UiModal', link: '/components/modal' },
          { text: 'UiRadio', link: '/components/radio' },
          { text: 'UiSelect', link: '/components/select' },
          { text: 'UiTable', link: '/components/table' },
          { text: 'UiTabs', link: '/components/tabs' },
          { text: 'UiTextfield', link: '/components/textfield' },
          { text: 'UiToast', link: '/components/toast' },
        ],
      },
    ],

    socialLinks: [{ icon: 'github', link: 'https://github.com/sunaropda/sunaropda.github.io' }],
  },
})
