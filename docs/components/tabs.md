<script setup lang="ts">
  import {ref} from 'vue'
  import UiTabs from '@/components/tabs/UiTabs.vue'

  const basicCurrent = ref<string>('t1')
  const basicTabs = [
    {id: 't1', tabLabel: '탭 버튼1'},
    {id: 't2', tabLabel: '탭 버튼2'},
    {id: 't3', tabLabel: '탭 버튼3'},
  ]

  const disabledCurrent = ref<string>('t1')
  const disabledTabs = [
    {id: 't1', tabLabel: '탭 버튼1'},
    {id: 't2', tabLabel: '탭 버튼2 (비활성)', disabled: true},
    {id: 't3', tabLabel: '탭 버튼3'},
  ]

  const slotCurrent = ref<string>('notice')
  const slotTabs = [
    {id: 'notice', tabLabel: '공지사항'},
    {id: 'faq', tabLabel: '자주 묻는 질문'},
  ]

  const verticalCurrent = ref<string>('v1')
  const verticalTabs = [
    {id: 'v1', tabLabel: '세로 탭1'},
    {id: 'v2', tabLabel: '세로 탭2'},
  ]
</script>

# UiTabs
여러 콘텐츠를 탭으로 나누고, 선택한 탭의 패널만 보여주는 컴포넌트

## 기본 사용법

`tabs` 배열로 탭 버튼을 만들고, 패널 내용은 `panel-{id}` 슬롯에 넣습니다.

<div class="vp-raw">
  <UiTabs v-model="basicCurrent" :tabs="basicTabs" tab-list-label="기본 탭 예시">
    <template #panel-t1>탭 패널 내용1</template>
    <template #panel-t2>탭 패널 내용2</template>
    <template #panel-t3>탭 패널 내용3</template>
  </UiTabs>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiTabs from '@/components/tabs/UiTabs.vue'

  const current = ref<string>('t1')
  const tabs = [
    { id: 't1', tabLabel: '탭 버튼1' },
    { id: 't2', tabLabel: '탭 버튼2' },
    { id: 't3', tabLabel: '탭 버튼3' },
  ]
</script>

<template>
  <UiTabs v-model="current" :tabs="tabs" tab-list-label="기본 탭 예시">
    <template #panel-t1>탭 패널 내용1</template>
    <template #panel-t2>탭 패널 내용2</template>
    <template #panel-t3>탭 패널 내용3</template>
  </UiTabs>
</template>
```

## Examples

### disabled

`disabled`가 `true`인 탭은 선택할 수 없고, 방향키로 이동할 때도 건너뜁니다.

<div class="vp-raw">
  <UiTabs v-model="disabledCurrent" :tabs="disabledTabs" tab-list-label="비활성 탭 예시">
    <template #panel-t1>탭 패널 내용1</template>
    <template #panel-t2>탭 패널 내용2</template>
    <template #panel-t3>탭 패널 내용3</template>
  </UiTabs>
</div>

```ts
const tabs = [
  { id: 't1', tabLabel: '탭 버튼1' },
  { id: 't2', tabLabel: '탭 버튼2 (비활성)', disabled: true },
  { id: 't3', tabLabel: '탭 버튼3' },
]
```

### 아이콘이 있는 탭 버튼 (슬롯)

탭 버튼에 마크업이 필요하면 `tab-{id}` 슬롯을 사용합니다. 슬롯을 넣지 않은 탭은 `tabLabel`을 표시합니다.

<div class="vp-raw">
  <UiTabs v-model="slotCurrent" :tabs="slotTabs" tab-list-label="탭 버튼 슬롯 예시">
    <template #tab-notice><span aria-hidden="true">📢</span> 공지사항</template>
    <template #panel-notice>공지사항 내용</template>
    <template #panel-faq>자주 묻는 질문 내용</template>
  </UiTabs>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiTabs from '@/components/tabs/UiTabs.vue'

  const current = ref<string>('notice')
  const tabs = [
    { id: 'notice', tabLabel: '공지사항' },
    { id: 'faq', tabLabel: '자주 묻는 질문' },
  ]
</script>

<template>
  <UiTabs v-model="current" :tabs="tabs" tab-list-label="탭 버튼 슬롯 예시">
    <template #tab-notice><span aria-hidden="true">📢</span> 공지사항</template>
    <template #panel-notice>공지사항 내용</template>
    <template #panel-faq>자주 묻는 질문 내용</template>
  </UiTabs>
</template>
```

### 세로 방향
<div class="vp-raw">
  <UiTabs v-model="verticalCurrent" :tabs="verticalTabs" orientation="vertical" tab-list-label="세로 탭 예시">
    <template #panel-v1>세로 탭 1 내용</template>
    <template #panel-v2>세로 탭 2 내용</template>
  </UiTabs>
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiTabs from '@/components/tabs/UiTabs.vue'

  const verticalCurrent = ref<string>('v1')
  const verticalTabs = [
    {id: 'v1', tabLabel: '세로 탭1'},
    {id: 'v2', tabLabel: '세로 탭2'},
  ]
</script>

<template>
  <UiTabs v-model="verticalCurrent" :tabs="verticalTabs" orientation="vertical" tab-list-label="세로 탭 예시">
    <template #panel-v1>세로 탭 1 내용</template>
    <template #panel-v2>세로 탭 2 내용</template>
  </UiTabs>
</template>
```

## Props

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` (필수) | `string` | - | 선택된 탭의 `id` |
| `tabs` (필수) | `TabItem[]` | - | 탭 목록. 아래 `TabItem` 참고 |
| `tabListLabel` (필수) | `string` | - | 탭 목록의 이름. 화면에는 보이지 않고 스크린 리더가 읽음 (`aria-label`) |
| `orientation` | `horizontal`\| `vertical` | `horizontal` | 가로/세로 방향 탭 선택 |

### TabItem

`tabs` 배열에 넣는 객체의 구조입니다.

| 속성 | Type | Default | 설명 |
|---|---|---|---|
| `id` (필수) | `string` | - | 탭을 구분하는 고유한 값. 슬롯 이름에도 사용 |
| `tabLabel` (필수) | `string` | - | 탭 버튼 문자열 |
| `disabled` | `boolean` | `false` | 해당 탭 비활성화 |

## Slots

슬롯 이름의 `{id}`에는 `TabItem`의 `id`를 넣습니다. 예를 들어 `id`가 `t1`이면 `#tab-t1`, `#panel-t1`입니다.

| 이름 | 설명 |
|---|---|
| `tab-{id}` | 탭 버튼 내용. 아이콘 등 마크업이 필요할 때 사용하며, 없으면 `tabLabel`을 표시합니다. |
| `panel-{id}` | 탭 패널 내용 |

## Events

| 이름 | 전달 값 | 설명 |
|---|---|---|
| `update:modelValue` | `string` | 선택된 탭이 바뀔 때 새 탭의 `id`를 전달. `v-model`을 사용하면 직접 처리하지 않아도 됨 |

## 접근성

### 키보드 조작

| 키 | 동작 |
|---|---|
| `Tab` | 선택된 탭으로 포커스 이동. 한 번 더 누르면 탭 목록을 벗어남 |
| `→` / `←` | 가로 탭: 다음 / 이전 탭 선택. 양 끝에서는 반대쪽 끝으로 이동 |
| `↓` / `↑` | 세로 탭: 다음 / 이전 탭 선택. 양 끝에서는 반대쪽 끝으로 이동 |
| `Home` / `End` | 첫 번째 / 마지막 탭 선택 |

- 방향키와 `Home`, `End`는 포커스를 옮기면서 탭을 바로 선택하며, 비활성 탭은 건너뜁니다.
- `v-model` 값과 일치하는 탭이 없거나 그 탭이 비활성 상태이면, `Tab` 키로 첫 번째 활성 탭에 포커스됩니다.

### 적용된 ARIA 속성

| 요소 | 속성 | 설명 |
|---|---|---|
| 탭 목록 | `role="tablist"`, `aria-label`, `aria-orientation` | `tabListLabel` 값을 이름으로 사용하고, 탭의 방향을 알림 |
| 탭 버튼 | `role="tab"`, `aria-selected`, `aria-controls` | 선택 여부와 연결된 패널을 알림 |
| 탭 패널 | `role="tabpanel"`, `aria-labelledby` | 연결된 탭 버튼을 패널의 이름으로 사용 |

탭과 패널의 `id`는 `useId`로 자동 생성되므로, 한 페이지에서 `UiTabs`를 여러 번 사용해도 겹치지 않습니다.
