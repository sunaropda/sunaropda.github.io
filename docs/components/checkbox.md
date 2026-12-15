<script lang="ts" setup>
import {ref} from 'vue'
import UiCheckbox from '@/components/checkbox/UiCheckbox.vue'
import UiCheckboxGroup from '@/components/checkbox/UiCheckboxGroup.vue'

const checked = ref(false)
const agreed = ref(false)
const checkboxList = [
  {value: '0', label: '체크박스 1'},
  {value: '1', label: '체크박스 2'},
  {value: '2', label: '체크박스 3'},
]

const checkedList = ref<string[]>([])
const checkDisbled = ref<string[]>(['1'])
const sizeModel = ref<string[]>(['0','1'])

const sizeList = [
  {value: '0', size: 'xs', label: '사이즈 xs'},
  {value: '1', size: 'sm', label: '사이즈 sm'},
  {value: '2', size: 'md', label: '사이즈 md (기본)'},
  {value: '3', size: 'lg', label: '사이즈 lg'},
  {value: '4', size: 'xl', label: '사이즈 xl'},
]
</script>


# UiCheckbox / UiCheckboxGroup
체크박스 컴포넌트

## 기본 사용법

```vue
<script lang="ts" setup>
  const checked = ref(false)
  const checkedList = ref<string[]>([])
</script>

<UiCheckbox v-model:checked="checked" />
<UiCheckboxGroup v-model="checkedList" :items="checkboxList" />
```
<UiCheckbox v-model:checked="checked" />
<p style="margin-top: 8px">checked: {{checked}}</p>

<UiCheckboxGroup :items="checkboxList" v-model="checkedList" />
<p>checked items: {{ checkedList}}</p>

## Examples


### disabled
<div style="margin-bottom:14px">
  <UiCheckbox v-model:checked="checkDisbled" value="0" disabled label=":disabled (unchecked)" />
  <UiCheckbox v-model:checked="checkDisbled" value="1" disabled label=":disabled (checked)" />
</div>

### size
<UiCheckbox v-for="item in sizeList" :key="item.value" v-model:checked="sizeModel" :value="item.value" :size="item.size" :label="item.label" />


### 아이콘이 있는 레이블 (슬롯)

<UiCheckbox v-model:checked="agreed">
  <span aria-hidden="true">🔒</span> 약관 동의 <strong>(필수)</strong>
</UiCheckbox>
<p>agreed: {{ agreed }}</p>

```vue
<UiCheckbox v-model:checked="agreed">
  <span aria-hidden="true">🔒</span> 약관 동의 <strong>(필수)</strong>
</UiCheckbox>
```

## Props

### UiCheckbox

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model:checked` | `boolean` | `false` | 체크 여부 |
| `disabled` | `boolean` | `false` | 비활성화 |
| `id` | `string` | - | `input`의 `id`. 입력하지 않으면 `useId`로 자동 생성 |
| `indeterminate` | `boolean` | `false` | 일부만 선택된 상태 표시 |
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

## 접근성
