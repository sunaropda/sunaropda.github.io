<script lang="ts" setup>
import {computed, ref} from 'vue'
import UiTextfield from '@/components/textfield/UiTextField.vue'
import UiButton from '@/components/button/UiButton.vue'

const addressBase = ref<string>('')
const addressDetails = ref<string>('')
const disabledModel = ref<string>('비활성 상태 값')
const readonlyModel = ref<string>('읽기 전용 값')
const searchModel = ref<string>('')
const passwordModel = ref<string>('')

const modelInputValidation = ref<string>('')
const isTouched = ref<boolean>(false)
const inputValidation = computed(() => isTouched.value && modelInputValidation.value.trim() === '')
</script>

# UiTextField

## 기본 사용법

<div class="vp-raw" style="display: flex; flex-direction: column; gap: 8px">
  <UiTextfield v-model="addressBase" label="주소" placeholder="기본 주소 (도로명 또는 지번 주소)" required />
  <UiTextfield v-model="addressDetails" placeholder="상세 주소" />
</div>

```vue
<script lang="ts" setup>
  import { ref } from 'vue'
  const addressBase = ref<string>('')
  const addressDetails = ref<string>('')
</script>

<template>
  <UiTextfield v-model="addressBase" label="주소" placeholder="기본 주소 (도로명 또는 지번 주소)" required />
  <UiTextfield v-model="addressDetails" placeholder="상세 주소" />
</template>
```

## Examples
<div class="vp-raw" style="display: flex; flex-direction: column; gap: 8px">
  <UiTextfield v-model="disabledModel" disabled />
  <UiTextfield v-model="readonlyModel" readonly />
  <UiTextfield v-model="searchModel" type="search" placeholder="검색어를 입력하세요" />
  <UiTextfield v-model="passwordModel" type="password" placeholder="비밀번호" />
  <UiTextfield label="이름"
    style="margin-top:20px"
    v-model="modelInputValidation"
    :invalid="inputValidation"
    required
    invalid-message="이름은 필수 입력입니다"
    helper-message="한글이름 입력"
    @blur="isTouched = true" />

  <UiTextfield label="이름"
    style="margin-top:20px"
    horizontal-label
    v-model="modelInputValidation"
    :invalid="inputValidation"
    required
    invalid-message="이름은 필수 입력입니다"
    helper-message="한글이름 입력"
    @blur="isTouched = true" />
  <br />

  ### input 높이
  <div style="margin-top: 20px;">
    <div class="textfield-box">
      <UiTextfield size="xs" placeholder="height: xs" label="높이 xs" horizontal-label />
      <UiButton size="xs">size: xs</UiButton>
    </div>
    <div class="textfield-box" style="margin-top:10px">
      <UiTextfield size="sm" placeholder="height: sm" label="높이 sm" horizontal-label />
      <UiButton size="sm">size: sm</UiButton>
    </div>
    <div class="textfield-box" style="margin-top:10px">
      <UiTextfield size="md" placeholder="height: md" label="높이 md" horizontal-label />
      <UiButton size="md">size: md</UiButton>
    </div>
    <div class="textfield-box" style="margin-top:10px">
      <UiTextfield size="lg" placeholder="height: lg" label="높이 lg" horizontal-label />
      <UiButton size="lg">size: lg</UiButton>
    </div>
    <div class="textfield-box" style="margin-top:10px">
      <UiTextfield size="xl" placeholder="height: xl" label="높이 xl" horizontal-label />
      <UiButton size="xl">size: xl</UiButton>
    </div>
  </div>

</div>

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

```vue
<UiTextfield v-model="nickname" aria-describedby="nickname-help">
  <template #label>닉네임 <small>(선택)</small></template>
  <template #helperSlot>
    <p id="nickname-help">한글 또는 영문 <strong>10자 이내</strong></p>
  </template>
</UiTextfield>
```

## Events


## 접근성
