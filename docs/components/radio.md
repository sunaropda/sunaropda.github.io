<script lang="ts" setup>
  import {ref} from 'vue'
  import UiRadio from '@/components/radio/UiRadio.vue'
  import UiRadioGroup from '@/components/radio/UiRadioGroup.vue'

  const radio1Model = ref<string>('0')
  const radioList = [
    {value: '0', label: '라디오 버튼 1'},
    {value: '1', label: '라디오 버튼 2'},
    {value: '2', label: '라디오 버튼 3'},
  ]

  const radio2Model = ref<string>('1')
  const radio2List = [
    {value: '0', label: '선택 조건 1'},
    {value: '1', label: '선택 조건 2'},
    {value: '2', label: '선택 조건 3'},
  ]

  const radio3Model = ref<string>('1')
  const sizeModel = ref<string>('0')
  const sizeList = [
    {value: '0', size: 'xs', label: '사이즈 xs'},
    {value: '1', size: 'sm', label: '사이즈 sm'},
    {value: '2', size: 'md', label: '사이즈 md (기본)'},
    {value: '3', size: 'lg', label: '사이즈 lg'},
    {value: '4', size: 'xl', label: '사이즈 xl'},
  ]
</script>

# UiRadio / UiRadioGroup
라디오 컴포넌트

## 기본 사용법

```vue
<script lang="ts" setup>
  const radio1Model = ref<string>('0')
  const radio2Model = ref<string>('1')

  const radioList = [
    {value: '0', label: '라디오 버튼 1'},
    {value: '1', label: '라디오 버튼 2'},
    {value: '2', label: '라디오 버튼 3'},
  ]

  const radio2List = [
    {value: '0', label: '선택 조건 1'},
    {value: '1', label: '선택 조건 2'},
    {value: '2', label: '선택 조건 3'},
  ]
</script>

<UiRadio v-model="radio1Model" v-for="radio in radioList" :key="radio.value" :value="radio.value" :label="radio.label" name="radio1" />
<UiRadioGroup v-model="radio2Model" :items="radio2List" name="radio2List" />

```

<UiRadio v-model="radio1Model" v-for="radio in radioList" :key="radio.value" :value="radio.value" :label="radio.label" name="radio1" />
<p>checked: {{ radio1Model }}</p>

<UiRadioGroup v-model="radio2Model" :items="radio2List" name="radio2List" />
<p>checked: {{ radio2Model }}</p>


## Examples

### disabled
<div style="margin-bottom:14px">
  <UiRadio v-model="radio3Model" value="0" disabled label=":disabled (unchecked)" name="radio3" />
  <UiRadio v-model="radio3Model" value="1" disabled label=":disabled (checked)" name="radio3" />
</div>

### size
<UiRadio v-for="radio in sizeList" :key="radio.value" v-model="sizeModel" :value="radio.value" :label="radio.label" :size="radio.size" name="radioSize" />


## Props

### UiRadio

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` | `string` | - | 선택된 라디오의 `value` |
| `value` (필수) | `string` | - | 선택했을 때 `v-model`에 저장되는 값 |
| `disabled` | `boolean` | `false` | 비활성화 |
| `id` | `string` | - | `input`의 `id`. 입력하지 않으면 `useId`로 자동 생성 |
| `label` | `string` | - | 레이블 문자열 |

`name`은 prop이 아니지만, 작성하면 `input` 요소에 그대로 전달됩니다. 함께 묶을 라디오에는 같은 `name`을 지정합니다.

### UiRadioGroup

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` | `string` | - | 선택된 항목의 `value` |
| `items` (필수) | `RadioItemProps[]` | - | 라디오 목록. 아래 `RadioItemProps` 참고 |
| `disabled` | `boolean` | `false` | 그룹 전체 비활성화 |
| `name` | `string` | - | 그룹 안의 모든 라디오에 적용할 `name` |

#### RadioItemProps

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
