<script lang="ts" setup>
import {computed, ref} from 'vue'
import UiTextfield from '@/components/textfield/UiTextField.vue'
import UiButton from '@/components/button/UiButton.vue'

const addressBase = ref<string>('')
const addressDetails = ref<string>('')

const searchModel = ref<string>('')
const passwordModel = ref<string>('')
const emailModel = ref<string>('')

const disabledModel = ref<string>('비활성 상태 값')
const readonlyModel = ref<string>('읽기 전용 값')

const nameModel = ref<string>('')
const isTouched = ref<boolean>(false)
const isNameInvalid = computed(() => isTouched.value && nameModel.value.trim() === '')

const horizontalName = ref<string>('')
const horizontalPhone = ref<string>('')
const nickname = ref<string>('')

const sizes = ['xs', 'sm', 'md', 'lg', 'xl'] as const
</script>

# UiTextField
한 줄 텍스트 입력 컴포넌트

## 기본 사용법

<div class="vp-raw" style="display: flex; flex-direction: column; gap: 8px">
  <UiTextfield v-model="addressBase" label="주소" placeholder="기본 주소 (도로명 또는 지번 주소)" required />
  <UiTextfield v-model="addressDetails" aria-label="상세 주소" placeholder="상세 주소" />
</div>

```vue
<script lang="ts" setup>
  import { ref } from 'vue'
  import UiTextfield from '@/components/textfield/UiTextField.vue'

  const addressBase = ref<string>('')
  const addressDetails = ref<string>('')
</script>

<template>
  <UiTextfield v-model="addressBase" label="주소" placeholder="기본 주소 (도로명 또는 지번 주소)" required />
  <UiTextfield v-model="addressDetails" aria-label="상세 주소" placeholder="상세 주소" />
</template>
```

## Examples

### type
<div class="vp-raw" style="display: flex; flex-direction: column; gap: 8px">
  <UiTextfield v-model="searchModel" type="search" label="검색" placeholder="검색어를 입력하세요" />
  <UiTextfield v-model="passwordModel" type="password" label="비밀번호" autocomplete="new-password" />
  <UiTextfield v-model="emailModel" type="email" label="이메일" placeholder="name@example.com" />
</div>

```vue
<UiTextfield v-model="searchModel" type="search" label="검색" placeholder="검색어를 입력하세요" />
<UiTextfield v-model="passwordModel" type="password" label="비밀번호" autocomplete="new-password" />
<UiTextfield v-model="emailModel" type="email" label="이메일" placeholder="name@example.com" />
```

### disabled / readonly
<div class="vp-raw" style="display: flex; flex-direction: column; gap: 8px">
  <UiTextfield v-model="disabledModel" label="비활성화" disabled />
  <UiTextfield v-model="readonlyModel" label="읽기 전용" readonly />
</div>

```vue
<UiTextfield v-model="disabledModel" label="비활성화" disabled />
<UiTextfield v-model="readonlyModel" label="읽기 전용" readonly />
```

### 도움말과 오류 메시지

입력창을 비워 둔 채 벗어나면 도움말 대신 오류 메시지를 표시합니다.

<div class="vp-raw">
  <UiTextfield v-model="nameModel" label="이름" required :invalid="isNameInvalid" helper-message="한글 이름 입력" invalid-message="이름은 필수 입력입니다" @blur="isTouched = true" />
</div>

```vue
<script lang="ts" setup>
  import { computed, ref } from 'vue'
  import UiTextfield from '@/components/textfield/UiTextField.vue'

  const nameModel = ref<string>('')
  const isTouched = ref<boolean>(false)
  const isNameInvalid = computed(() => isTouched.value && nameModel.value.trim() === '')
</script>

<template>
  <UiTextfield
    v-model="nameModel"
    label="이름"
    required
    :invalid="isNameInvalid"
    helper-message="한글 이름 입력"
    invalid-message="이름은 필수 입력입니다"
    @blur="isTouched = true" />
</template>
```

### 가로 레이블

`horizontal-label-width`로 레이블 너비를 맞추면 여러 입력창을 나란히 정렬할 수 있습니다.

<div class="vp-raw" style="display: flex; flex-direction: column; gap: 8px">
  <UiTextfield v-model="horizontalName" label="이름" horizontal-label :horizontal-label-width="100" />
  <UiTextfield v-model="horizontalPhone" type="tel" label="휴대폰 번호" horizontal-label :horizontal-label-width="100" helper-message="숫자만 입력" />
</div>

```vue
<UiTextfield v-model="horizontalName" label="이름" horizontal-label :horizontal-label-width="100" />
<UiTextfield
  v-model="horizontalPhone"
  type="tel"
  label="휴대폰 번호"
  horizontal-label
  :horizontal-label-width="100"
  helper-message="숫자만 입력" />
```

### size

같은 `size`의 `UiButton`과 나란히 배치한 예시입니다.

<div class="vp-raw" style="display: flex; flex-direction: column; gap: 10px">
  <div v-for="size in sizes" :key="size" class="textfield-box">
    <UiTextfield :size="size" :label="`높이 ${size}`" :placeholder="`size: ${size}`" horizontal-label />
    <UiButton :size="size">size: {{ size }}</UiButton>
  </div>
</div>

```vue
<UiTextfield size="xs" label="높이 xs" placeholder="size: xs" horizontal-label />
<UiButton size="xs">size: xs</UiButton>
```

### 레이블과 도움말 슬롯
<div class="vp-raw">
  <UiTextfield v-model="nickname" aria-describedby="nickname-help">
    <template #label>닉네임 <small>(선택)</small></template>
    <template #helperSlot><p id="nickname-help" style="margin-top: 8px; font-size: 13px">한글 또는 영문 <strong>10자 이내</strong></p></template>
  </UiTextfield>
</div>

```vue
<UiTextfield v-model="nickname" aria-describedby="nickname-help">
  <template #label>닉네임 <small>(선택)</small></template>
  <template #helperSlot>
    <p id="nickname-help">한글 또는 영문 <strong>10자 이내</strong></p>
  </template>
</UiTextfield>
```

## Props

| Prop | Type | Default | 설명 |
|---|---|---|---|
| `v-model` | `string` | - | 입력값. 값이 있고 입력창에 포커스가 있으면 삭제 버튼 표시 |
| `id` | `string` | - | `input`의 `id`. 입력하지 않으면 `useId`로 자동 생성 |
| `label` | `string` | - | 레이블 문자열 |
| `type` | `'text' \| 'password' \| 'email' \| 'search' \| 'tel' \| 'url'` | - | `input`의 `type`. 입력하지 않으면 브라우저 기본값인 `text`로 동작 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 입력창 높이 |
| `horizontalLabel` | `boolean` | `false` | 레이블과 입력창을 가로로 배치 |
| `horizontalLabelWidth` | `number` | `80` | 가로 배치일 때 레이블 너비 (px). 레이블이 더 길면 줄바꿈 |
| `disabled` | `boolean` | `false` | 비활성화 |
| `readonly` | `boolean` | `false` | 읽기 전용 |
| `required` | `boolean` | `false` | 레이블 옆에 `*`를 표시하고 `aria-required` 적용. 브라우저 기본 필수 입력 검사는 하지 않음 |
| `invalid` | `boolean` | `false` | 오류 상태 표시 |
| `helperMessage` | `string` | - | 입력창 아래 도움말 |
| `invalidMessage` | `string` | - | 오류 메시지. `invalid`가 `true`일 때 `helperMessage` 대신 표시 |

### 그 외 속성

Props에 없는 속성은 종류에 따라 적용되는 요소가 다릅니다.

| 속성 | 적용되는 요소 |
|---|---|
| `class` | 입력창 테두리 영역 (`.ui-input`) |
| `style` | 가장 바깥 요소 (`.ui-text-field`) |
| `placeholder`, `maxlength`, `@blur` 등 나머지 | `input` |

## Slots

| 이름 | 설명 |
|---|---|
| `label` | 레이블 내용. 아이콘 등 마크업이 필요할 때 사용하며, 없으면 `label` prop 문자열을 표시합니다. 슬롯과 `label`이 모두 없으면 `<label>` 요소를 만들지 않습니다. |
| `helperSlot` | 입력창 아래 메시지 영역. 사용하면 `helperMessage`와 `invalidMessage`가 표시되지 않습니다. 슬롯 내용을 스크린 리더가 읽게 하려면 내용에 `id`를 지정하고 같은 값을 `aria-describedby`로 전달합니다. |

사용 예시는 [레이블과 도움말 슬롯](#레이블과-도움말-슬롯)을 참고하세요.

## Events

| 이름 | 전달 값 | 설명 |
|---|---|---|
| `update:modelValue` | `string` | 입력값이 바뀔 때 발생. 삭제 버튼을 누르면 빈 문자열(`''`)을 전달 |

`v-model`을 사용하면 직접 처리하지 않아도 됩니다. `@focus`, `@blur`, `@keydown` 등 기본 이벤트는 `input`에 적용됩니다.

## 접근성

### 키보드 조작

| 키 | 동작 |
|---|---|
| `Tab` | 입력창으로 포커스 이동. 삭제 버튼이 보이면 다음 `Tab`에서 삭제 버튼으로 이동 |
| `Enter` / `Space` | 삭제 버튼에서 누르면 입력값을 지우고 입력창으로 포커스 이동 |

### 적용된 속성

| 상황 | 속성 | 설명 |
|---|---|---|
| 레이블 사용 | `for`, `id` | `<label>`과 `input`을 자동으로 연결 |
| `required` | `aria-required="true"` | 필수 입력임을 알림. 화면의 `*`는 `aria-hidden`으로 읽지 않음 |
| `invalid` | `aria-invalid="true"` | 입력값에 오류가 있음을 알림 |
| 도움말, 오류 메시지 | `aria-describedby` | 현재 보이는 메시지를 `input`에 연결. 직접 지정한 `aria-describedby`가 있으면 함께 적용 |
| 삭제 버튼 | `aria-label="입력 내용 삭제"` | 아이콘만 있는 버튼의 이름 |

### 사용할 때 주의할 점

- `placeholder`는 입력하면 사라지므로 레이블을 대신할 수 없습니다. `label`을 쓰지 않을 때는 `aria-label`을 지정합니다.
- 오류는 테두리 색만으로 알리지 말고 `invalidMessage`로 이유를 함께 알려줍니다.
- 오류 메시지는 입력창에 포커스가 있을 때 설명으로 읽히며, 나타나는 즉시 자동으로 읽히지는 않습니다. 폼을 제출할 때 오류가 있으면 해당 입력창으로 포커스를 옮겨 주는 것이 좋습니다.
