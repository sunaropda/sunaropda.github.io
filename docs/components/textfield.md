<script lang="ts" setup>
import {computed, ref} from 'vue'
import UiTextfield from '@/components/textfield/UiTextField.vue'

const model = ref<string>('')
const disabledModel = ref<string>('비활성 상태 값')
const readonlyModel = ref<string>('읽기 전용 값')
const searchModel = ref<string>('')
const passwordhModel = ref<string>('')

const modelInputValidation = ref<string>('')
const isTouched = ref<boolean>(false)
const inputValidation = computed(() => isTouched.value && modelInputValidation.value.trim() === '')

</script>

# UiTextField

## 기본 사용법

<UiTextfield v-model="model" label="기본 주소" placeholder="도로명 또는 지번 주소" required />

```vue
<script lang="ts" setup>
  import { ref } from 'vue'
  const model = ref<string>('')
</script>

<template>
  <UiTextfield v-model="model" label="기본 주소" placeholder="도로명 또는 지번 주소" required />
</template>
```

## Examples
<div class="vp-raw" style="display: flex; flex-direction: column; gap: 10px">
  <UiTextfield v-model="disabledModel" disabled />
  <UiTextfield v-model="readonlyModel" readonly />
  <UiTextfield v-model="searchModel" type="search" placeholder="검색어를 입력하세요" />
  <UiTextfield v-model="passwordhModel" type="password" placeholder="비밀번호" />
  <UiTextfield label="이름"
    v-model="modelInputValidation"
    :invalid="inputValidation"
    required
    invalid-message="이름은 필수 입력입니다"
    helper-message="한글이름 입력"
    @blur="isTouched = true" />
</div>

## Props


## Slots


## Events


## 접근성
