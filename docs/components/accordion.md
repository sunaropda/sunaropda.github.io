<script setup lang="ts">
  import {ref} from 'vue'
  import UiAccordion from '@/components/accordion/UiAccordion.vue'

  const basicExpanded = ref<string[]>(['a1'])
  const multipleExpanded = ref<string[]>(['a1', 'a2'])
  const clickableExpanded = ref<string[]>([])
  const items = [
    {id: 'a1', title: '아코디언 제목 1'},
    {id: 'a2', title: '아코디언 제목 2'},
    {id: 'a3', title: '아코디언 제목 3'},
  ]

  const slotExpanded = ref<string[]>([])
  const slotItems = [
    {id: 'delivery', title: '배송 안내'},
    {id: 'refund', title: '환불 안내'},
  ]
</script>

# UiAccordion
제목과 버튼으로 콘텐츠 패널을 열고 닫는 컴포넌트

## 기본 사용법

`items` 배열로 항목을 만들고, 패널 내용은 `panel-{id}` 슬롯에 넣습니다. 기본적으로 한 번에 하나만 열리며, 열린 항목을 다시 누르면 닫힙니다.

<div class="vp-raw">
  <UiAccordion v-model="basicExpanded" :items="items">
    <template #panel-a1>아코디언 1의 패널 내용</template>
    <template #panel-a2>아코디언 2의 패널 내용</template>
    <template #panel-a3>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p style="margin-top:10px; font-size:0.9em; color: var(--ui-color-text-tertiary)">열린 항목: {{ basicExpanded }}</p>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiAccordion from '@/components/accordion/UiAccordion.vue'

  const expanded = ref<string[]>(['a1'])
  const items = [
    { id: 'a1', title: '아코디언 제목 1' },
    { id: 'a2', title: '아코디언 제목 2' },
    { id: 'a3', title: '아코디언 제목 3' },
  ]
</script>

<template>
  <UiAccordion v-model="expanded" :items="items">
    <template #panel-a1>아코디언 1의 패널 내용</template>
    <template #panel-a2>아코디언 2의 패널 내용</template>
    <template #panel-a3>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p>열린 항목: {{ expanded }}</p>
</template>
```

## Examples

### 여러 개 열기 (allowMultiple)

`allowMultiple`을 넣으면 여러 항목을 동시에 열 수 있습니다.

<div class="vp-raw">
  <UiAccordion v-model="multipleExpanded" :items="items" allow-multiple>
    <template #panel-a1>아코디언 1의 패널 내용</template>
    <template #panel-a2>아코디언 2의 패널 내용</template>
    <template #panel-a3>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p style="margin-top:10px; font-size:0.9em; color: var(--ui-color-text-tertiary)">열린 항목: {{ multipleExpanded }}</p>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiAccordion from '@/components/accordion/UiAccordion.vue'

  const expanded = ref<string[]>(['a1', 'a2'])
  const items = [
    { id: 'a1', title: '아코디언 제목 1' },
    { id: 'a2', title: '아코디언 제목 2' },
    { id: 'a3', title: '아코디언 제목 3' },
  ]
</script>

<template>
  <UiAccordion v-model="expanded" :items="items" allow-multiple>
    <template #panel-a1>아코디언 1의 패널 내용</template>
    <template #panel-a2>아코디언 2의 패널 내용</template>
    <template #panel-a3>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p>열린 항목: {{ expanded }}</p>
</template>
```

### 제목 영역 클릭 (headerClickable)

기본값은 오른쪽 화살표 버튼만 누를 수 있습니다. `headerClickable`을 넣으면 제목 영역 전체가 버튼이 됩니다.

<div class="vp-raw">
  <UiAccordion v-model="clickableExpanded" :items="items" header-clickable>
    <template #panel-a1>아코디언 1의 패널 내용</template>
    <template #panel-a2>아코디언 2의 패널 내용</template>
    <template #panel-a3>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p style="margin-top:10px; font-size:0.9em; color: var(--ui-color-text-tertiary)">열린 항목: {{ clickableExpanded }}</p>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiAccordion from '@/components/accordion/UiAccordion.vue'

  const expanded = ref<string[]>([])
  const items = [
    { id: 'a1', title: '아코디언 제목 1' },
    { id: 'a2', title: '아코디언 제목 2' },
    { id: 'a3', title: '아코디언 제목 3' },
  ]
</script>

<template>
  <UiAccordion v-model="expanded" :items="items" header-clickable>
    <template #panel-a1>아코디언 1의 패널 내용</template>
    <template #panel-a2>아코디언 2의 패널 내용</template>
    <template #panel-a3>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p>열린 항목: {{ expanded }}</p>
</template>
```

### 아이콘이 있는 제목 (슬롯)

제목에 마크업이 필요하면 `title-{id}` 슬롯을 사용합니다. 슬롯을 넣지 않은 항목은 `title`을 표시합니다.

<div class="vp-raw">
  <UiAccordion v-model="slotExpanded" :items="slotItems">
    <template #title-delivery><span><span aria-hidden="true">🚚</span> 배송 안내</span></template>
    <template #panel-delivery>배송 안내 내용</template>
    <template #panel-refund>환불 안내 내용</template>
  </UiAccordion>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiAccordion from '@/components/accordion/UiAccordion.vue'

  const expanded = ref<string[]>([])
  const items = [
    { id: 'delivery', title: '배송 안내' },
    { id: 'refund', title: '환불 안내' },
  ]
</script>

<template>
  <UiAccordion v-model="expanded" :items="items">
    <template #title-delivery><span><span aria-hidden="true">🚚</span> 배송 안내</span></template>
    <template #panel-delivery>배송 안내 내용</template>
    <template #panel-refund>환불 안내 내용</template>
  </UiAccordion>
</template>
```

## Props

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` | `string[]` | `[]` | 열린 항목의 `id` 목록. 하나만 열리는 경우에도 배열을 사용하며, 생략하면 모두 닫힌 상태로 시작 |
| `items` (필수) | `AccordionItem[]` | - | 항목 목록. 아래 `AccordionItem` 참고 |
| `allowMultiple` | `boolean` | `false` | 여러 항목을 동시에 열 수 있는지 여부 |
| `headerClickable` | `boolean` | `false` | 제목 영역 전체를 버튼으로 사용할지 여부 |

`allowMultiple`은 항목을 누를 때의 동작만 정합니다. `v-model`의 초깃값에 `id`를 여러 개 넣으면 `allowMultiple`이 없어도 처음에는 모두 열려 있습니다.

### AccordionItem

`items` 배열에 넣는 객체의 구조입니다.

| 속성 | Type | Default | 설명 |
|---|---|---|---|
| `id` (필수) | `string` | - | 항목을 구분하는 고유한 값. 슬롯 이름에도 사용 |
| `title` (필수) | `string` | - | 제목 문자열 |

## Slots

슬롯 이름의 `{id}`에는 `AccordionItem`의 `id`를 넣습니다. 예를 들어 `id`가 `a1`이면 `#title-a1`, `#panel-a1`입니다.

| 이름 | 설명 |
|---|---|
| `title-{id}` | 제목 내용. 아이콘 등 마크업이 필요할 때 사용하며, 없으면 `title`을 표시합니다. `h3` 안에 들어가므로 `span` 같은 인라인 요소만 사용합니다. |
| `panel-{id}` | 패널 내용 |

## Events

| 이름 | 전달 값 | 설명 |
|---|---|---|
| `update:modelValue` | `string[]` | 항목을 열거나 닫을 때 열린 항목의 `id` 목록을 전달. `v-model`을 사용하면 직접 처리하지 않아도 됨 |
| `toggle` | `string` | 항목을 열거나 닫을 때 누른 항목의 `id`를 전달 |

## 접근성

### 키보드 조작

네이티브 `button`의 기본 동작을 사용합니다.

| 키 | 동작 |
|---|---|
| `Tab` / `Shift` + `Tab` | 다음 / 이전 요소로 포커스 이동 |
| `Enter` / `Space` | 포커스된 항목의 패널을 열거나 닫음 |

닫힌 패널은 `hidden` 속성으로 숨기므로, 패널 안의 링크나 버튼에 포커스되지 않고 스크린 리더도 읽지 않습니다.

### 적용된 ARIA 속성

| 요소 | 속성 | 설명 |
|---|---|---|
| 버튼 | `aria-expanded`, `aria-controls` | 열림 여부와 연결된 패널을 알림 |
| 화살표 버튼 | `aria-labelledby` | 텍스트가 없으므로 항목의 제목을 버튼 이름으로 사용. `headerClickable`이면 버튼 안의 제목이 이름이 되므로 사용하지 않음 |

- 제목은 `h3`로 마크업되어 스크린 리더의 제목 탐색 기능으로 이동할 수 있습니다.
- 항목, 제목, 패널의 `id`는 `useId`로 자동 생성되므로, 한 페이지에서 `UiAccordion`을 여러 번 사용해도 겹치지 않습니다.
