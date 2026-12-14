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
    // 중첩에서 &__요소, &--변형, &대문자 금지
    'selector-nested-pattern': '^(?!.*&(_|--|[A-Za-z]|-[\\w-]*(_|--|[A-Z]))).+$',
  },
}
