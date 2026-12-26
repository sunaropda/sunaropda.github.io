<script setup lang="ts">
import {ref} from 'vue'
import UiButton from '@/components/button/UiButton.vue'

const count = ref<number>(0)
</script>

# UiButton
버튼 컴포넌트

## 기본 사용법

<div class="vp-raw preview-btns">
  <UiButton @click="count++">클릭 횟수: {{ count }}</UiButton>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiButton from '@/components/button/UiButton.vue'

  const count = ref<number>(0)
</script>

<template>
  <UiButton @click="count++">클릭 횟수: {{ count }}</UiButton>
</template>
```

## Examples

### tag

페이지를 이동할 때는 `tag="a"`와 `href`를, 동작을 실행할 때는 기본값인 `button`을 사용합니다.

<div class="vp-raw preview-btns">
  <UiButton tag="a" href="#tag">tag: a</UiButton>
  <UiButton>tag: button</UiButton>
</div>

```vue
<UiButton tag="a" href="#tag">tag: a</UiButton>
<UiButton>tag: button</UiButton>
```

### size
<div class="vp-raw preview-btns">
  <UiButton size="xs">size: xs</UiButton>
  <UiButton size="sm">size: sm</UiButton>
  <UiButton size="md">size: md</UiButton>
  <UiButton size="lg">size: lg</UiButton>
  <UiButton size="xl">size: xl</UiButton>
</div>

```vue
<UiButton size="xs">size: xs</UiButton>
<UiButton size="sm">size: sm</UiButton>
<UiButton size="md">size: md</UiButton>
<UiButton size="lg">size: lg</UiButton>
<UiButton size="xl">size: xl</UiButton>
```

### color / appearance

`color`는 `outlined`와 `filled`에 적용됩니다.

<div class="vp-raw preview-btns">
  <UiButton color="primary">primary</UiButton>
  <UiButton color="secondary">secondary</UiButton>
  <UiButton color="success">success</UiButton>
  <UiButton color="warning">warning</UiButton>
  <UiButton color="danger">danger</UiButton>
</div>
<div class="vp-raw preview-btns">
  <UiButton appearance="filled" color="primary">primary</UiButton>
  <UiButton appearance="filled" color="secondary">secondary</UiButton>
  <UiButton appearance="filled" color="success">success</UiButton>
  <UiButton appearance="filled" color="warning">warning</UiButton>
  <UiButton appearance="filled" color="danger">danger</UiButton>
</div>
<div class="vp-raw preview-btns">
  <UiButton appearance="ghost">ghost</UiButton>
</div>

```vue
<UiButton color="primary">primary</UiButton>
<UiButton appearance="filled" color="primary">primary</UiButton>
<UiButton appearance="ghost">ghost</UiButton>
```

### disabled
<div class="vp-raw preview-btns">
  <UiButton disabled>outlined</UiButton>
  <UiButton appearance="filled" disabled>filled</UiButton>
  <UiButton tag="a" href="#disabled" disabled>tag: a</UiButton>
  <UiButton appearance="ghost" disabled>ghost</UiButton>
  <UiButton appearance="ghost" tag="a" href="#disabled" disabled>ghost - tag: a</UiButton>
</div>

```vue
<UiButton disabled>outlined</UiButton>
<UiButton appearance="filled" disabled>filled</UiButton>
<UiButton tag="a" href="#disabled" disabled>tag: a</UiButton>
<UiButton appearance="ghost" disabled>ghost</UiButton>
<UiButton appearance="ghost" tag="a" href="#disabled" disabled>ghost - tag: a</UiButton>
```

### 아이콘 전용 버튼

글자가 없는 버튼에는 `icon-button`과 `aria-label`을 함께 지정합니다.

<div class="vp-raw preview-btns">
  <UiButton icon-button aria-label="닫기" style="width: 46px"><span aria-hidden="true">✕</span></UiButton>
  <UiButton icon-button aria-label="검색" appearance="filled" style="width: 46px"><span aria-hidden="true">🔍</span></UiButton>
</div>

```vue
<UiButton icon-button aria-label="닫기" style="width: 46px">
  <span aria-hidden="true">✕</span>
</UiButton>
<UiButton icon-button aria-label="검색" appearance="filled" style="width: 46px">
  <span aria-hidden="true">🔍</span>
</UiButton>
```

## Props
| Prop | Type | Default | 설명 |
|---|---|---|---|
| `tag` | `'button' \| 'a'` | `'button'` | 렌더링할 요소 |
| `href` | `string` | — | `tag="a"`일 때 **필수**. `tag="button"`에는 사용 불가 |
| `appearance` | `'outlined' \| 'filled' \| 'ghost'` | `'outlined'` | 버튼 모양 |
| `color` | `'primary' \| 'secondary' \| 'success' \| 'warning' \| 'danger'` | `'primary'` | 색상. `outlined`, `filled`에 적용 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 크기 |
| `disabled` | `boolean` | `false` | `a`일 때는 `href` 제거, 포커스·클릭 차단 |
| `iconButton` | `boolean` | `false` | 아이콘 전용 버튼 |
| `ariaLabel` | `string` | — | `iconButton`일 때 **필수**. 스크린 리더용 이름 |

## Slots

| Slot | 설명 |
|---|---|
| `default` | 버튼 내용 (텍스트, 아이콘 등) |

## Events

별도로 정의한 이벤트는 없습니다. `@click`, `@focus` 등 기본 이벤트를 작성하면 렌더링된 `button` 또는 `a` 요소에 적용됩니다.

## 접근성

### 키보드 조작

| 키 | `button` | `a` |
|---|---|---|
| `Tab` | 포커스 이동 | 포커스 이동 |
| `Enter` | 실행 | 링크 이동 |
| `Space` | 실행 | 동작 없음 |

### 적용된 속성

| 상황 | 속성 | 설명 |
|---|---|---|
| 아이콘 전용 버튼 | `aria-label` | `ariaLabel` 값을 버튼의 이름으로 사용 |
| `button` 비활성화 | `disabled`, `aria-disabled="true"` | 포커스와 실행을 막음 |
| `a` 비활성화 | `aria-disabled="true"`, `tabindex="-1"` | `href`를 제거하고 `Tab` 키 이동에서 제외 |

### 사용할 때 주의할 점

- 아이콘 전용 버튼의 `ariaLabel`에는 아이콘 모양이 아니라 동작을 적습니다. (예: "엑스" 대신 "닫기")
- 버튼 안의 장식용 아이콘에는 `aria-hidden="true"`를 지정해 스크린 리더가 읽지 않게 합니다.
- 색상만으로 의미를 전달하지 않습니다. `danger` 버튼이라면 "삭제"처럼 동작을 알 수 있는 글자를 함께 씁니다.
