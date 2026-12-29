<script setup lang="ts">
  import {ref} from 'vue'
  import UiSelect from '@/components/select/UiSelect.vue'
  import UiButton from '@/components/button/UiButton.vue'

  const select01Model = ref<string>()
  const select01 = [
    {id: '0', label: '셀렉트박스 1번'},
    {id: '1', label: '셀렉트박스 2번'},
    {id: '2', label: '셀렉트박스 3번', disabled: true},
    {id: '3', label: '셀렉트박스 4번'},
    {id: '4', label: '셀렉트박스 5번'},
  ]

  const labelModel = ref<string>('')
  const slotModel = ref<string>('')
  const placeholderModel = ref<string>('')
  const disabledModel = ref<string>('week')
  const optionDisabledModel = ref<string>('')
  const periodOptions = [
    {id: 'today', label: '오늘'},
    {id: 'week', label: '최근 1주일'},
    {id: 'month', label: '최근 1개월'},
  ]
  const statusOptions = [
    {id: 'wait', label: '대기'},
    {id: 'progress', label: '처리 중'},
    {id: 'hold', label: '보류 (비활성)', disabled: true},
    {id: 'done', label: '완료'},
  ]

  const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

# UiSelect
여러 항목 중 하나를 골라 선택하는 드롭다운 컴포넌트

## 기본 사용법

`options` 배열로 항목을 만들고, 선택한 항목의 `id`를 `v-model`로 주고받습니다. 화면에 보이는 라벨이 없으면 `selectLabel`로 이름을 넣습니다.

<div class="vp-raw">
  <UiSelect :options="select01" v-model="select01Model" select-label="셀렉트박스 예제1" />
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiSelect from '@/components/select/UiSelect.vue'

  const selected = ref<string>()
  const options = [
    { id: '0', label: '셀렉트박스 1번' },
    { id: '1', label: '셀렉트박스 2번' },
    { id: '2', label: '셀렉트박스 3번', disabled: true },
    { id: '3', label: '셀렉트박스 4번' },
    { id: '4', label: '셀렉트박스 5번' },
  ]
</script>

<template>
  <UiSelect v-model="selected" :options="options" select-label="셀렉트박스 예제1" />
</template>
```

## Examples

### label

`label`을 넣으면 화면에 라벨이 보이고 셀렉트와 연결됩니다. `orientation="horizontal"`이면 라벨이 왼쪽에 놓이며, 라벨 너비는 `horizontalLabelWidth`로 조절합니다.

<div class="vp-raw" style="display: flex; flex-direction: column; gap: 20px">
  <UiSelect v-model="labelModel" :options="periodOptions" label="조회 기간" />
  <UiSelect v-model="labelModel" :options="periodOptions" label="조회 기간" orientation="horizontal" :horizontal-label-width="100" />
</div>

```vue
<UiSelect v-model="selected" :options="options" label="조회 기간" />
<UiSelect
  v-model="selected"
  :options="options"
  label="조회 기간"
  orientation="horizontal"
  :horizontal-label-width="100" />
```

### 라벨에 마크업 넣기 (슬롯)

라벨에 아이콘 등 마크업이 필요하면 `label` 슬롯을 사용합니다. 이때 `label` prop도 함께 넣으면 스크린 리더는 그 값을 이름으로 읽습니다.

<div class="vp-raw">
  <UiSelect v-model="slotModel" :options="periodOptions" label="조회 기간">
    <template #label><span aria-hidden="true">📅</span>&nbsp;조회 기간</template>
  </UiSelect>
</div>

```vue
<UiSelect v-model="selected" :options="options" label="조회 기간">
  <template #label><span aria-hidden="true">📅</span>&nbsp;조회 기간</template>
</UiSelect>
```

### placeholder

선택한 항목이 없을 때 보여줄 문구입니다.

<div class="vp-raw">
  <UiSelect v-model="placeholderModel" :options="periodOptions" label="조회 기간" placeholder="기간을 선택하세요" />
</div>

```vue
<UiSelect v-model="selected" :options="options" label="조회 기간" placeholder="기간을 선택하세요" />
```

### disabled

`disabled`를 넣으면 셀렉트 전체가 비활성화됩니다. 항목 하나만 막으려면 `options`의 해당 항목에 `disabled: true`를 넣습니다. 비활성 항목은 선택할 수 없고, 방향키로 이동할 때도 건너뜁니다.

<div class="vp-raw" style="display: flex; flex-direction: column; gap: 20px">
  <UiSelect v-model="disabledModel" :options="periodOptions" label="전체 비활성" disabled />
  <UiSelect v-model="optionDisabledModel" :options="statusOptions" label="항목 비활성" />
</div>

```vue
<script setup lang="ts">
  import { ref } from 'vue'
  import UiSelect from '@/components/select/UiSelect.vue'

  const period = ref<string>('week')
  const periodOptions = [
    { id: 'today', label: '오늘' },
    { id: 'week', label: '최근 1주일' },
    { id: 'month', label: '최근 1개월' },
  ]

  const status = ref<string>('')
  const statusOptions = [
    { id: 'wait', label: '대기' },
    { id: 'progress', label: '처리 중' },
    { id: 'hold', label: '보류 (비활성)', disabled: true },
    { id: 'done', label: '완료' },
  ]
</script>

<template>
  <UiSelect v-model="period" :options="periodOptions" label="전체 비활성" disabled />
  <UiSelect v-model="status" :options="statusOptions" label="항목 비활성" />
</template>
```

### size

같은 `size`의 `UiButton`과 높이가 같습니다. 왼쪽은 외부 `<label>`을 `id`로 연결한 예시, 오른쪽은 `label` prop을 가로로 배치한 예시입니다.

<div class="vp-raw" style="display:flex; gap: 20px">
  <div  style="width: 300px">
    <div v-for="(size, index) in sizes" :key="size" :style="index > 0 ? 'margin-top: 10px' : ''">
      <label :for="`test01-${index}`">높이 {{size}}</label>
      <div style="display:flex; gap:10px; margin-top:8px">
        <UiSelect :id="`test01-${index}`" :options="select01" v-model="select01Model" :size="size"  style="flex: 1" />
        <UiButton :size="size" style="width: 100px">size: {{ size }}</UiButton>
      </div>
    </div>
  </div>

  <div style="display: flex; flex-direction: column; gap: 10px; width: 380px; margin-top:30px">
    <div v-for="size in sizes" :key="size" class="selectfield-box">
      <UiSelect :options="select01" v-model="select01Model" :size="size" :label="`높이 ${size}`" orientation="horizontal" />
      <UiButton :size="size" style="width: 100px">size: {{ size }}</UiButton>
    </div>
  </div>
</div>

```vue
<!-- 외부 라벨: label의 for와 UiSelect의 id를 같은 값으로 연결 -->
<div v-for="(size, index) in sizes" :key="size">
  <label :for="`test01-${index}`">높이 {{ size }}</label>
  <div style="display: flex; gap: 10px">
    <UiSelect :id="`test01-${index}`" v-model="selected" :options="options" :size="size" style="flex: 1" />
    <UiButton :size="size" style="width: 100px">size: {{ size }}</UiButton>
  </div>
</div>

<!-- label prop: 가로 배치 -->
<div v-for="size in sizes" :key="size" class="selectfield-box">
  <UiSelect v-model="selected" :options="options" :size="size" :label="`높이 ${size}`" orientation="horizontal" />
  <UiButton :size="size" style="width: 100px">size: {{ size }}</UiButton>
</div>
```

## Props

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` | `string` | `''` | 선택한 항목의 `id`. 일치하는 항목이 없으면 `placeholder`를 표시 |
| `options` (필수) | `OptionItem[]` | - | 항목 목록. 아래 `OptionItem` 참고 |
| `label` | `string` | - | 화면에 보이는 라벨 |
| `selectLabel` | `string` | - | 화면에는 보이지 않고 스크린 리더가 읽는 이름 (`aria-label`) |
| `placeholder` | `string` | `선택하세요` | 선택한 항목이 없을 때 표시할 문구 |
| `size` | `xs` \| `sm` \| `md` \| `lg` \| `xl` | `md` | 셀렉트 높이 |
| `orientation` | `horizontal` \| `vertical` | `vertical` | 라벨 배치 방향. `horizontal`이면 라벨이 왼쪽에 놓임 |
| `horizontalLabelWidth` | `number` | `80` | 가로 배치일 때 라벨 너비(px) |
| `disabled` | `boolean` | `false` | 셀렉트 전체 비활성화 |
| `id` | `string` | 자동 생성 | 트리거 버튼의 `id`. 외부 `<label for>`와 연결할 때 사용 |

::: warning label과 selectLabel은 하나만 사용하세요
함께 넣으면 `selectLabel`이 우선되어, 화면에 보이는 라벨과 스크린 리더가 읽는 이름이 달라집니다.
:::

### OptionItem

`options` 배열에 넣는 객체의 구조입니다.

| 속성 | Type | Default | 설명 |
|---|---|---|---|
| `id` (필수) | `string` | - | 항목을 구분하는 고유한 값. `v-model`에 저장됨 |
| `label` (필수) | `string` | - | 항목에 표시할 문자열 |
| `disabled` | `boolean` | `false` | 해당 항목 비활성화 |

## Slots

| 이름 | 설명 |
|---|---|
| `label` | 라벨 내용. 마크업이 필요할 때 사용하며, 없으면 `label` prop을 표시합니다. |

## Events

| 이름 | 전달 값 | 설명 |
|---|---|---|
| `update:modelValue` | `string` | 선택한 항목이 바뀔 때 새 항목의 `id`를 전달. `v-model`을 사용하면 직접 처리하지 않아도 됨 |
| `select` | `OptionItem` | 항목을 고를 때 해당 항목 객체를 전달. 이미 선택된 항목을 다시 골라도 발생 |

## 접근성

WAI-ARIA APG의 선택 전용 콤보박스(Select-Only Combobox) 패턴을 바탕으로 만들었습니다.

### 키보드 조작

| 키 | 목록이 닫혀 있을 때 | 목록이 열려 있을 때 |
|---|---|---|
| `Enter` / `Space` | 목록 열기 | 현재 항목을 선택하고 닫기 |
| `↓` / `↑` | 목록 열기 | 다음 / 이전 항목으로 이동. 양 끝에서는 반대쪽 끝으로 이동 |
| `Home` / `End` | - | 첫 번째 / 마지막 항목으로 이동 |
| `Esc` | - | 선택을 바꾸지 않고 닫기 |
| `Tab` | 다음 요소로 포커스 이동 | 선택을 바꾸지 않고 닫은 뒤 다음 요소로 포커스 이동 |

- 목록을 열면 선택한 항목에서 시작합니다. 선택한 항목이 없거나 비활성 상태이면 첫 번째 활성 항목에서 시작합니다.
- 방향키와 `Home`, `End`는 현재 항목만 옮기며, `Enter`나 `Space`를 눌러야 값이 바뀝니다. 비활성 항목은 건너뜁니다.
- 포커스는 트리거 버튼에 그대로 두고, 현재 항목은 `aria-activedescendant`로 알립니다.
- 셀렉트 바깥을 클릭해도 목록이 닫힙니다.

### 적용된 ARIA 속성

| 요소 | 속성 | 설명 |
|---|---|---|
| 트리거 버튼 | `role="combobox"`, `aria-haspopup="listbox"`, `aria-controls` | 목록을 여는 콤보박스임을 알리고 목록과 연결 |
| 트리거 버튼 | `aria-expanded` | 목록이 열려 있는지 알림 |
| 트리거 버튼 | `aria-activedescendant` | 목록이 열려 있을 때 현재 항목의 `id`를 알림 |
| 트리거 버튼, 목록 | `aria-label` | `selectLabel` 값을 이름으로 사용하고, 없으면 `label` 값을 사용 |
| 목록 | `role="listbox"` | 선택 목록임을 알림 |
| 항목 | `role="option"`, `aria-selected`, `aria-disabled` | 선택 여부와 비활성 여부를 알림 |

목록과 항목의 `id`는 `useId`로 자동 생성되므로, 한 페이지에서 `UiSelect`를 여러 번 사용해도 겹치지 않습니다.
