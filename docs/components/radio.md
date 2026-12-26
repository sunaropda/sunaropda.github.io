<script lang="ts" setup>
  import {ref} from 'vue'
  import UiRadio from '@/components/radio/UiRadio.vue'
  import UiRadioGroup from '@/components/radio/UiRadioGroup.vue'

  const radioModel = ref<string>('0')
  const groupModel = ref<string>('1')
  const radioList = [
    {value: '0', label: '선택 조건 1'},
    {value: '1', label: '선택 조건 2'},
    {value: '2', label: '선택 조건 3'},
  ]

  const disabledModel = ref<string>('1')
  const disabledItemModel = ref<string>('0')
  const disabledItems = [
    {value: '0', label: '선택 가능'},
    {value: '1', label: '선택 불가', disabled: true},
    {value: '2', label: '선택 가능'},
  ]
  const disabledGroupModel = ref<string>('1')

  const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
  const sizeModel = ref<string>('md')

  const payModel = ref<string>('card')
  const deliveryModel = ref<string>('door')
  const deliveryList = [
    {value: 'door', label: '문 앞'},
    {value: 'office', label: '경비실'},
    {value: 'direct', label: '직접 수령'},
  ]
</script>

# UiRadio / UiRadioGroup
라디오 컴포넌트

## 기본 사용법

### UiRadioGroup

여러 항목 중에서 하나만 선택할 때 사용합니다. 목록을 배열로 전달합니다.

<div class="vp-raw">
  <UiRadioGroup v-model="groupModel" :items="radioList" name="basic-group" aria-label="라디오 그룹 예시" />
</div>

checked: {{ groupModel }}

```vue
<script lang="ts" setup>
  import { ref } from 'vue'
  import UiRadioGroup from '@/components/radio/UiRadioGroup.vue'

  const groupModel = ref<string>('1')
  const radioList = [
    { value: '0', label: '선택 조건 1' },
    { value: '1', label: '선택 조건 2' },
    { value: '2', label: '선택 조건 3' },
  ]
</script>

<template>
  <UiRadioGroup
    v-model="groupModel"
    :items="radioList"
    name="basic-group"
    aria-label="라디오 그룹 예시" />
</template>
```

### UiRadio

항목을 직접 배치할 때 사용합니다. 함께 묶을 라디오에는 같은 `v-model`과 `name`을 지정합니다.

<div class="vp-raw" role="radiogroup" aria-label="라디오 예시">
  <UiRadio v-model="radioModel" value="0" label="라디오 버튼 1" name="basic-radio" />
  <UiRadio v-model="radioModel" value="1" label="라디오 버튼 2" name="basic-radio" />
</div>

checked: {{ radioModel }}

```vue
<script lang="ts" setup>
  import { ref } from 'vue'
  import UiRadio from '@/components/radio/UiRadio.vue'

  const radioModel = ref<string>('0')
</script>

<template>
  <div role="radiogroup" aria-label="라디오 예시">
    <UiRadio v-model="radioModel" value="0" label="라디오 버튼 1" name="basic-radio" />
    <UiRadio v-model="radioModel" value="1" label="라디오 버튼 2" name="basic-radio" />
  </div>
</template>
```

## Examples

### disabled
<div class="vp-raw" role="radiogroup" aria-label="비활성 라디오 예시">
  <UiRadio v-model="disabledModel" value="0" disabled label=":disabled (unchecked)" name="disabled-radio" />
  <UiRadio v-model="disabledModel" value="1" disabled label=":disabled (checked)" name="disabled-radio" />
</div>

```vue
<UiRadio v-model="disabledModel" value="0" disabled label=":disabled (unchecked)" name="disabled-radio" />
<UiRadio v-model="disabledModel" value="1" disabled label=":disabled (checked)" name="disabled-radio" />
```

### 그룹 disabled

항목에 `disabled`를 넣으면 그 항목만, `UiRadioGroup`에 넣으면 전체가 비활성화됩니다.

<div class="vp-raw">
  <UiRadioGroup v-model="disabledItemModel" :items="disabledItems" name="disabled-item" aria-label="일부 비활성화 예시" />
  <UiRadioGroup v-model="disabledGroupModel" :items="radioList" disabled name="disabled-group" aria-label="전체 비활성화 예시" style="margin-top: 10px" />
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
  <UiRadioGroup v-model="disabledItemModel" :items="disabledItems" name="disabled-item" aria-label="일부 비활성화 예시" />
  <!-- 전체 비활성화 -->
  <UiRadioGroup v-model="disabledGroupModel" :items="radioList" disabled name="disabled-group" aria-label="전체 비활성화 예시" />
</template>
```

### size
<div class="vp-raw" role="radiogroup" aria-label="크기 예시">
  <UiRadio v-for="size in sizes" :key="size" v-model="sizeModel" :value="size" :size="size" :label="`size: ${size}`" name="size-radio" />
</div>

```vue
<UiRadio v-model="sizeModel" value="xs" size="xs" label="size: xs" name="size-radio" />
<UiRadio v-model="sizeModel" value="sm" size="sm" label="size: sm" name="size-radio" />
<UiRadio v-model="sizeModel" value="md" size="md" label="size: md" name="size-radio" />
<UiRadio v-model="sizeModel" value="lg" size="lg" label="size: lg" name="size-radio" />
<UiRadio v-model="sizeModel" value="xl" size="xl" label="size: xl" name="size-radio" />
```

### 아이콘이 있는 레이블 (슬롯)
<div class="vp-raw" role="radiogroup" aria-label="결제 수단">
  <UiRadio v-model="payModel" value="card" name="pay"><span aria-hidden="true">💳</span> 카드 결제</UiRadio>
  <UiRadio v-model="payModel" value="bank" name="pay"><span aria-hidden="true">🏦</span> 계좌 이체</UiRadio>
</div>

```vue
<div role="radiogroup" aria-label="결제 수단">
  <UiRadio v-model="payModel" value="card" name="pay">
    <span aria-hidden="true">💳</span> 카드 결제
  </UiRadio>
  <UiRadio v-model="payModel" value="bank" name="pay">
    <span aria-hidden="true">🏦</span> 계좌 이체
  </UiRadio>
</div>
```

### 제목이 있는 그룹

화면에 제목이 있으면 `aria-labelledby`로 제목과 그룹을 연결합니다.

<div class="vp-raw">
  <p id="delivery-title" style="margin-bottom: 8px; font-weight: 700">배송 장소</p>
  <UiRadioGroup v-model="deliveryModel" :items="deliveryList" name="delivery" aria-labelledby="delivery-title" />
</div>

```vue
<p id="delivery-title">배송 장소</p>
<UiRadioGroup
  v-model="deliveryModel"
  :items="deliveryList"
  name="delivery"
  aria-labelledby="delivery-title" />
```

## Props

### UiRadio

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` | `string` | - | 선택된 라디오의 `value` |
| `value` (필수) | `string` | - | 선택했을 때 `v-model`에 저장되는 값 |
| `disabled` | `boolean` | `false` | 비활성화 |
| `id` | `string` | - | `input`의 `id`. 입력하지 않으면 `useId`로 자동 생성 |
| `label` | `string` | - | 레이블 문자열 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 크기. 입력하지 않으면 `md`와 같은 크기 |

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

| 컴포넌트 | 이름 | 전달 값 | 설명 |
|---|---|---|---|
| `UiRadio` | `update:modelValue` | `string` | 선택했을 때 해당 라디오의 `value`를 전달 |
| `UiRadioGroup` | `update:modelValue` | `string` | 선택된 항목이 바뀔 때 새 항목의 `value`를 전달 |

`v-model`을 사용하면 직접 처리하지 않아도 됩니다. `UiRadio`에 작성한 `@change`, `@blur` 등 기본 이벤트는 `input`에 적용됩니다.

## 접근성

### 키보드 조작

같은 `name`으로 묶인 라디오에서 브라우저가 기본으로 제공하는 동작입니다.

| 키 | 동작 |
|---|---|
| `Tab` | 그룹에서 선택된 라디오로 포커스 이동. 한 번 더 누르면 그룹을 벗어남 |
| `↓` / `→` | 다음 라디오 선택 |
| `↑` / `←` | 이전 라디오 선택 |
| `Space` | 포커스된 라디오 선택 |

### 적용된 속성

- 기본 `<input type="radio">`를 사용하므로 역할과 선택 상태를 스크린 리더가 읽습니다.
- `<label>`의 `for`와 `input`의 `id`가 자동으로 연결되어, 레이블을 클릭해도 선택됩니다.
- `UiRadioGroup`에는 `role="radiogroup"`이 적용됩니다.
- `disabled`이면 포커스와 선택이 모두 차단됩니다.

### 사용할 때 주의할 점

- **`name`을 꼭 지정합니다.** `name`이 없으면 브라우저가 라디오를 하나의 그룹으로 인식하지 못해 방향키로 이동할 수 없습니다. 한 페이지에 그룹이 여러 개면 그룹마다 다른 `name`을 사용합니다.
- `UiRadioGroup`에는 `aria-label` 또는 `aria-labelledby`로 이름을 지정합니다. 이름이 있어야 스크린 리더가 무엇에 대한 선택인지 알려줍니다.
- `UiRadio`를 직접 배치할 때는 감싸는 요소에 `role="radiogroup"`과 이름을 함께 지정합니다.
- 레이블 안의 장식용 아이콘에는 `aria-hidden="true"`를 지정합니다.
