<script lang="ts" setup>
import {computed, ref} from 'vue'
import UiCheckbox from '@/components/checkbox/UiCheckbox.vue'
import UiCheckboxGroup from '@/components/checkbox/UiCheckboxGroup.vue'

const checked = ref<boolean>(false)
const checkedList = ref<string[]>([])
const checkboxList = [
  {value: '0', label: '체크박스 1'},
  {value: '1', label: '체크박스 2'},
  {value: '2', label: '체크박스 3'},
]

const disabledOff = ref<boolean>(false)
const disabledOn = ref<boolean>(true)
const disabledItemList = ref<string[]>(['0'])
const disabledItems = [
  {value: '0', label: '선택 가능'},
  {value: '1', label: '선택 불가', disabled: true},
  {value: '2', label: '선택 가능'},
]
const disabledGroupList = ref<string[]>(['1'])

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
const sizeChecked = ref<boolean>(true)

const fruits = ref<string[]>(['apple'])
const fruitList = [
  {value: 'apple', label: '사과'},
  {value: 'grape', label: '포도'},
  {value: 'melon', label: '멜론'},
]
const isAllChecked = computed({
  get: () => fruits.value.length === fruitList.length,
  set: (checked) => {
    fruits.value = checked ? fruitList.map((fruit) => fruit.value) : []
  },
})
const isPartiallyChecked = computed(() => fruits.value.length > 0 && !isAllChecked.value)

const agreed = ref<boolean>(false)
const hobbies = ref<string[]>([])
const hobbyList = [
  {value: 'reading', label: '독서'},
  {value: 'music', label: '음악'},
  {value: 'travel', label: '여행'},
]
</script>

# UiCheckbox / UiCheckboxGroup
체크박스 컴포넌트

## 기본 사용법

### UiCheckbox

하나의 값을 켜고 끌 때 사용합니다.

<div class="vp-raw">
  <UiCheckbox v-model:checked="checked" label="체크박스" />
</div>

checked: {{ checked }}

```vue
<script lang="ts" setup>
  import { ref } from 'vue'
  import UiCheckbox from '@/components/checkbox/UiCheckbox.vue'

  const checked = ref<boolean>(false)
</script>

<template>
  <UiCheckbox v-model:checked="checked" label="체크박스" />
</template>
```

### UiCheckboxGroup

여러 항목 중에서 원하는 만큼 선택할 때 사용합니다.

<div class="vp-raw">
  <UiCheckboxGroup v-model="checkedList" :items="checkboxList" aria-label="체크박스 그룹 예시" />
</div>

checked items: {{ checkedList }}

```vue
<script lang="ts" setup>
  import { ref } from 'vue'
  import UiCheckboxGroup from '@/components/checkbox/UiCheckboxGroup.vue'

  const checkedList = ref<string[]>([])
  const checkboxList = [
    { value: '0', label: '체크박스 1' },
    { value: '1', label: '체크박스 2' },
    { value: '2', label: '체크박스 3' },
  ]
</script>

<template>
  <UiCheckboxGroup
    v-model="checkedList"
    :items="checkboxList"
    aria-label="체크박스 그룹 예시" />
</template>
```

## Examples

### disabled
<div class="vp-raw">
  <UiCheckbox v-model:checked="disabledOff" disabled label=":disabled (unchecked)" />
  <UiCheckbox v-model:checked="disabledOn" disabled label=":disabled (checked)" />
</div>

```vue
<UiCheckbox v-model:checked="disabledOff" disabled label=":disabled (unchecked)" />
<UiCheckbox v-model:checked="disabledOn" disabled label=":disabled (checked)" />
```

### 그룹 disabled

항목에 `disabled`를 넣으면 그 항목만, `UiCheckboxGroup`에 넣으면 전체가 비활성화됩니다.

<div class="vp-raw">
  <UiCheckboxGroup v-model="disabledItemList" :items="disabledItems" aria-label="일부 비활성화 예시" />
  <UiCheckboxGroup v-model="disabledGroupList" :items="checkboxList" disabled aria-label="전체 비활성화 예시" style="margin-top: 10px" />
</div>

```vue
<script lang="ts" setup>
  const disabledItems = [
    { value: '0', label: '선택 가능' },
    { value: '1', label: '선택 불가', disabled: true },
    { value: '2', label: '선택 가능' },
  ]
</script>

<template>
  <!-- 일부 항목만 비활성화 -->
  <UiCheckboxGroup v-model="disabledItemList" :items="disabledItems" aria-label="일부 비활성화 예시" />
  <!-- 전체 비활성화 -->
  <UiCheckboxGroup v-model="disabledGroupList" :items="checkboxList" disabled aria-label="전체 비활성화 예시" />
</template>
```

### size
<div class="vp-raw">
  <UiCheckbox v-for="size in sizes" :key="size" v-model:checked="sizeChecked" :size="size" :label="`size: ${size}`" />
</div>

```vue
<UiCheckbox v-model:checked="checked" size="xs" label="size: xs" />
<UiCheckbox v-model:checked="checked" size="sm" label="size: sm" />
<UiCheckbox v-model:checked="checked" size="md" label="size: md" />
<UiCheckbox v-model:checked="checked" size="lg" label="size: lg" />
<UiCheckbox v-model:checked="checked" size="xl" label="size: xl" />
```

### indeterminate (전체 선택)

항목이 일부만 선택되면 "전체 선택" 체크박스를 `indeterminate` 상태로 표시합니다. 이 상태에서 누르면 모두 선택됩니다.

<div class="vp-raw">
  <UiCheckbox v-model:checked="isAllChecked" :indeterminate="isPartiallyChecked" label="전체 선택" />
  <UiCheckboxGroup v-model="fruits" :items="fruitList" aria-label="과일 선택" style="margin-top: 10px; padding-left: 20px" />
</div>

checked items: {{ fruits }}

```vue
<script lang="ts" setup>
  import { computed, ref } from 'vue'
  import UiCheckbox from '@/components/checkbox/UiCheckbox.vue'
  import UiCheckboxGroup from '@/components/checkbox/UiCheckboxGroup.vue'

  const fruits = ref<string[]>(['apple'])
  const fruitList = [
    { value: 'apple', label: '사과' },
    { value: 'grape', label: '포도' },
    { value: 'melon', label: '멜론' },
  ]

  // 읽을 때는 전체 선택 여부를 계산하고, 바뀔 때는 전체 선택 또는 전체 해제
  const isAllChecked = computed({
    get: () => fruits.value.length === fruitList.length,
    set: (checked) => {
      fruits.value = checked ? fruitList.map((fruit) => fruit.value) : []
    },
  })
  const isPartiallyChecked = computed(() => fruits.value.length > 0 && !isAllChecked.value)
</script>

<template>
  <UiCheckbox v-model:checked="isAllChecked" :indeterminate="isPartiallyChecked" label="전체 선택" />
  <UiCheckboxGroup v-model="fruits" :items="fruitList" aria-label="과일 선택" />
</template>
```

### 아이콘이 있는 레이블 (슬롯)
<div class="vp-raw">
  <UiCheckbox v-model:checked="agreed"><span aria-hidden="true">🔒</span> 약관 동의 <strong>(필수)</strong></UiCheckbox>
</div>

agreed: {{ agreed }}

```vue
<UiCheckbox v-model:checked="agreed">
  <span aria-hidden="true">🔒</span> 약관 동의 <strong>(필수)</strong>
</UiCheckbox>
```

### 제목이 있는 그룹

화면에 제목이 있으면 `aria-labelledby`로 제목과 그룹을 연결합니다.

<div class="vp-raw">
  <p id="hobby-title" style="margin-bottom: 8px; font-weight: 700">취미 (복수 선택)</p>
  <UiCheckboxGroup v-model="hobbies" :items="hobbyList" aria-labelledby="hobby-title" />
</div>

```vue
<p id="hobby-title">취미 (복수 선택)</p>
<UiCheckboxGroup v-model="hobbies" :items="hobbyList" aria-labelledby="hobby-title" />
```

## Props

### UiCheckbox

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model:checked` | `boolean` | `false` | 체크 여부 |
| `disabled` | `boolean` | `false` | 비활성화 |
| `id` | `string` | - | `input`의 `id`. 입력하지 않으면 `useId`로 자동 생성 |
| `indeterminate` | `boolean` | `false` | 일부만 선택된 상태 표시. 표시만 바뀌며 `checked` 값에는 영향을 주지 않음 |
| `label` | `string` | - | 레이블 문자열 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 크기 |

### UiCheckboxGroup

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` | `string[]` | `[]` | 선택된 항목의 `value` 목록 |
| `items` (필수) | `CheckboxItemProps[]` | - | 체크박스 목록. 아래 `CheckboxItemProps` 참고 |
| `disabled` | `boolean` | `false` | 그룹 전체 비활성화 |

#### CheckboxItemProps

`items` 배열에 넣는 객체의 구조입니다.

| 속성 | Type | Default | 설명 |
|---|---|---|---|
| `value` (필수) | `string` | - | 항목을 구분하는 고유한 값 |
| `label` | `string` | - | 레이블 문자열 |
| `disabled` | `boolean` | `false` | 해당 항목만 비활성화 |

## Slots

| 이름 | 설명 |
| --- | --- |
| `default` | 레이블 내용. 아이콘 등 마크업이 필요할 때 사용하며, 없으면 `label` prop 문자열을 표시합니다. 슬롯과 `label`이 모두 없으면 `<label>` 요소를 만들지 않습니다. |

## Events

| 컴포넌트 | 이름 | 전달 값 | 설명 |
|---|---|---|---|
| `UiCheckbox` | `update:checked` | `boolean` | 체크 여부가 바뀔 때 발생 |
| `UiCheckboxGroup` | `update:modelValue` | `string[]` | 선택 목록이 바뀔 때 발생 |

`v-model`을 사용하면 직접 처리하지 않아도 됩니다. `UiCheckbox`에 작성한 `@change`, `@blur` 등 기본 이벤트는 `input`에 적용됩니다.

## 접근성

### 키보드 조작

| 키 | 동작 |
|---|---|
| `Tab` | 다음 체크박스로 포커스 이동. 비활성 항목은 건너뜀 |
| `Space` | 선택 / 해제 |

### 적용된 속성

- 기본 `<input type="checkbox">`를 사용하므로 역할과 체크 상태를 스크린 리더가 읽습니다.
- `<label>`의 `for`와 `input`의 `id`가 자동으로 연결되어, 레이블을 클릭해도 선택됩니다.
- `indeterminate`이면 스크린 리더가 일부만 선택된 상태로 읽습니다.
- `UiCheckboxGroup`에는 `role="group"`이 적용됩니다.
- `disabled`이면 포커스와 선택이 모두 차단됩니다.

### 사용할 때 주의할 점

- 레이블 없이 사용할 때는 `aria-label`을 지정합니다. 지정한 값은 `input`에 전달됩니다.

  ```vue
  <UiCheckbox v-model:checked="checked" aria-label="1번 게시글 선택" />
  ```

- `UiCheckboxGroup`에는 `aria-label` 또는 `aria-labelledby`로 이름을 지정합니다. 이름이 있어야 스크린 리더가 무엇에 대한 선택인지 알려줍니다.
- 레이블 안의 장식용 아이콘에는 `aria-hidden="true"`를 지정합니다.
