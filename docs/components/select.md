<script setup lang="ts">
  import {ref} from 'vue'
  import UiSelect from '@/components/select/UiSelect.vue'

  const select01Model = ref<string>()
  const select01 = [
    {id: '0', label: '셀렉트박스 1번'},
    {id: '1', label: '셀렉트박스 2번'},
    {id: '2', label: '셀렉트박스 3번', disabled: true},
    {id: '3', label: '셀렉트박스 4번'},
    {id: '4', label: '셀렉트박스 5번'},
  ]
</script>

# UiSelect
셀렉트 드롭다운

## 기본 사용법

<div class="vp-raw">
  <UiSelect :options="select01" v-model="select01Model" aria-label="셀렉트박스 예제1" />
</div>

## Examples


## Props
| Prop | Type | Default | 설명 |
|---|---|---|---|


## Slots

| Slot | 설명 |
|---|---|

## Events

## 접근성
