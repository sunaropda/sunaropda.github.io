# Vue UI Kit

웹퍼블리셔 포트폴리오용 Vue 3 + TypeScript UI 컴포넌트 라이브러리. API 연동 없이 UI 마크업, 접근성, UI 개발 역량을 보여주는 것이 목적이다.

목표, 일정, 컴포넌트 목록과 진행 상황은 `md/포트폴리오-계획서.md`를 참고한다.

## 작업 원칙

- HTML/CSS는 사용자가 직접 작성하고, Claude는 검토한다. 요청 없이 대신 작성하지 않는다.
- Vue/TS 로직은 설명을 먼저 하고, 작은 단위로 진행한다.
- 사용자가 면접에서 설명할 수 있어야 하므로, 불필요하게 복잡한 구현이나 요청하지 않은 기능을 넣지 않는다.
- 컴포넌트를 완성하면 예상 면접 질문으로 이해도를 확인한다.

## 명령어

패키지 관리는 pnpm만 사용한다.

- `pnpm dev`: 데모 + 문서 개발 서버 (데모 http://127.0.0.1:8100/, 문서 http://127.0.0.1:8100/docs/)
- `pnpm type-check`: 타입 검사
- `pnpm lint`: Oxlint + ESLint (`--fix`로 파일이 자동 수정됨)
- `pnpm lint:style`: Stylelint 검사
- `pnpm build:site`: 데모 → 문서 순서로 빌드. 데모 빌드가 `dist`를 비우므로 순서를 바꾸지 않는다.

테스트 도구는 없다. 수정 후 `pnpm type-check`와 관련 린트로 확인한다.

`main`에 push하면 GitHub Pages에 자동 배포된다. 작업은 별도 브랜치에서 하고 PR로 합친다.

## 구조

- `src/components/{이름}/Ui{이름}.vue`: 컴포넌트
- `src/styles/00_abstracts/`: SCSS 변수, 믹스인 (CSS로 출력되지 않음)
- `src/styles/01_basic/`: 토큰, 글꼴, reset
- `src/styles/02_components/_{이름}.scss`: 컴포넌트 스타일
- `docs/components/{이름}.md`: 컴포넌트 문서 (VitePress)
- `src/App.vue`: 데모 화면 (관리자 대시보드 예정)

## 컴포넌트

- `<script lang="ts" setup>`을 사용하고 `script` → `template` → `style` 순서로 작성한다.
- props는 타입 기반 `defineProps`, 양방향 바인딩은 `defineModel`, 자동 id는 `useId`를 사용한다.
- 네이티브 HTML 요소와 속성을 우선 사용하고, 부족한 부분만 ARIA로 보완한다.
- 키보드 조작과 ARIA 패턴은 WAI-ARIA APG를 따른다.

## 스타일

- 스타일은 `02_components/`에 작성하고, `.vue`의 `<style lang="scss" scoped>`에서 `@use`로 불러온다. (`UiTabs`는 하위 컴포넌트까지 적용하려고 `scoped`를 쓰지 않음)
- 색상은 원시 토큰(`gray-300`)보다 의미 토큰(`color-border`)을 우선 사용한다.
- 전역 reset(`ui.base.scss`)은 데모에만 적용되고 문서에는 없다. 필요한 초기화는 컴포넌트 스타일 안에서 처리한다.
- z-index는 숫자를 직접 쓰지 않고 `zidx()` 믹스인을 사용한다.

클래스 이름은 케밥 케이스를 사용하고, BEM(`__`, `--`)은 사용하지 않는다.

| 구분 | 규칙 | 예시 |
|---|---|---|
| 블록 | `ui-컴포넌트명` | `.ui-button` |
| 하위 요소 | `ui-` 없이 작성하고 블록 안에 중첩 | `.ui-accordion .accordion-header` |
| 변형 | 블록에 붙여서 작성 | `&.filled`, `&.primary`, `&.md` |
| 상태 | HTML/ARIA 속성 우선, 불가능할 때만 `is-` | `:disabled`, `[aria-selected='true']`, `&.is-loading` |

변형 이름은 정해진 단어만 사용한다.

- 모양: `filled`, `outlined`, `ghost`
- 색상: `primary`, `secondary`, `success`, `warning`, `danger`
- 크기: `xs`, `sm`, `md`, `lg`, `xl`

## 문서

- 컴포넌트의 props, 슬롯, 이벤트, 키보드 동작이 바뀌면 `docs/components/`의 문서도 함께 수정한다.
- 구성은 `docs/components/tabs.md`를 기준으로 한다: 기본 사용법 → Examples → Props → Slots → Events → 접근성
- 미리보기는 `<div class="vp-raw">`로 감싸고, 바로 아래에 같은 예제 코드를 넣는다.
- 새 문서는 `docs/.vitepress/config.ts`의 `sidebar`에도 추가한다.

## 커밋 메시지

한국어로 작성하고, 앞에 `feat:`, `fix:`, `docs:`, `chore:` 또는 컴포넌트 이름(`UiTabs:`)을 붙인다.
