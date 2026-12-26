/** @type {import('stylelint').Config} */
export default {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-standard-vue/scss'],

  ignoreFiles: [
    'dist/**',
    'docs/.vitepress/cache/**',
    'docs/.vitepress/dist/**',
    'src/styles/00_abstracts/_rem.scss',
    'src/styles/01_basic/_reset.scss',
  ],

  rules: {
    // 케밥 케이스: 소문자, 숫자, 하이픈(-)만 허용
    'selector-class-pattern': '^[a-z][a-z0-9]*(-[a-z0-9]+)*$',
    // 중첩에서 &__요소, &--변형, &대문자 금지 ([\s\S]: 여러 줄 선택자도 검사)
    'selector-nested-pattern': '^(?![\\s\\S]*&(_|--|[A-Za-z]|-[\\w-]*(_|--|[A-Z])))[\\s\\S]+$',
    // 함수 이름도 케밥 케이스, 비공개(private) 함수는 맨 앞에 _ 허용
    'scss/at-function-pattern': '^_?[a-z][a-z0-9]*(-[a-z0-9]+)*$',

    // 빈 줄 규칙 사용 안 함
    'rule-empty-line-before': null, // 선택자 블록 앞
    'at-rule-empty-line-before': null, // @include, @media 등 앞
    'declaration-empty-line-before': null, // 속성 앞
    'custom-property-empty-line-before': null, // CSS 변수(--*) 앞
    'comment-empty-line-before': null, // /* */ 주석 앞
    'scss/double-slash-comment-empty-line-before': null, // // 주석 앞
    'scss/dollar-variable-empty-line-before': null, // $변수 앞
  },
}
