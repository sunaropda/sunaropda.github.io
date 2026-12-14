import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitepress'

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
        items: [{ text: 'UIButton', link: '/components/button' }],
      },
    ],

    socialLinks: [{ icon: 'github', link: 'https://github.com/sunaropda/sunaropda.github.io' }],
  },
})
