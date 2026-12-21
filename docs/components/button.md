<script setup lang="ts">
import UiButton from '@/components/button/UiButton.vue'
</script>

# UiButton
버튼 컴포넌트

## 기본 사용법
가장 단순한 예제 1개 + 코드

## Examples

### tag
<div class="preview-btns">
  <UiButton tag="a" href="#none">tag: a</UiButton>
  <UiButton>tag: button</UiButton>
</div>

### size
<div class="preview-btns">
  <UiButton size="xs">size: xs</UiButton>
  <UiButton size="sm">size: sm</UiButton>
  <UiButton size="md">size: md</UiButton>
  <UiButton size="lg">size: lg</UiButton>
  <UiButton size="xl">size: xl</UiButton>
</div>

### color
<div class="preview-btns">
  <UiButton color="primary">primary</UiButton>
  <UiButton color="secondary">secondary</UiButton>
  <UiButton color="success">success</UiButton>
  <UiButton color="warning">warning</UiButton>
  <UiButton color="danger">danger</UiButton>
  <UiButton color="danger" disabled>outlined :disabled</UiButton>
</div>

<div class="preview-btns">
  <UiButton appearance="filled" color="primary">primary</UiButton>
  <UiButton appearance="filled" color="secondary">secondary</UiButton>
  <UiButton appearance="filled" color="success">success</UiButton>
  <UiButton appearance="filled" color="warning">warning</UiButton>
  <UiButton appearance="filled" color="danger">danger</UiButton>
  <UiButton appearance="filled" color="danger" disabled>filled :disabled</UiButton>
</div>


## Props
| Prop | Type | Default | 설명 |
|---|---|---|---|
| `tag` | `'button' \| 'a'` | `'button'` | 렌더링할 요소 |
| `href` | `string` | — | `tag="a"`일 때 **필수**. `tag="button"`에는 사용 불가 |
| `appearance` | `'outlined' \| 'filled' \| 'ghost'` | `'outlined'` | |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | |
| `disabled` | `boolean` | `false` | `a`일 때는 `href` 제거, 포커스·클릭 차단 |
| `iconButton` | `boolean` | `false` | 아이콘 전용 버튼 |
| `ariaLabel` | `string` | — | `iconButton`일 때 **필수**. 스크린 리더용 이름 |

## Slots

| Slot | 설명 |
|---|---|
| `default` | 버튼 내용 (텍스트, 아이콘 등) |

## Events

## 접근성
