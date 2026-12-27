<script setup lang="ts">
  import {ref, watch} from 'vue'
  import UiAccordion from '@/components/accordion/UiAccordion.vue'

  const modelAccordion01 = ref<string[]>(['0'])
  const accordion01 = ref([
    {id: '0', title: '아코디언 제목 1'},
    {id: '1', title: '아코디언 제목 2'},
    {id: '2', title: '아코디언 제목 3'},
  ])

  const modelAccordion02 = ref<string[]>([])
  const accordion02 = ref([
    {id: '0', title: '아코디언 제목 1'},
    {id: '1', title: '아코디언 제목 2'},
    {id: '2', title: '아코디언 제목 3'},
  ])

  const modelAccordion03 = ref<string[]>([])
  const accordion03 = ref([
    {id: '0', title: '아코디언 제목 1'},
    {id: '1', title: '아코디언 제목 2'},
    {id: '2', title: '아코디언 제목 3'},
  ])

// watch(modelAccordion01, (value) => console.log('modelAccordion01', value), { immediate: true })
// watch(modelAccordion02, (value) => console.log('modelAccordion02', value), { immediate: true })
</script>

# UiAccordion
아코디언

## 기본 사용법

## Examples

### 하나씩 열림
<div class="vp-raw">
  <UiAccordion v-model="modelAccordion01" :items="accordion01">
    <template #panel-0>아코디언 1의 패널 내용</template>
    <template #panel-1>아코디언 2의 패널 내용</template>
    <template #panel-2>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p style="margin-top:10px; font-size:0.9em; collor: var(--ui-color-text-secondary:)">열린 항목: {{ modelAccordion01 }}</p>
</div>

### 여러개 열림 (allowMultiple)
<div class="vp-raw">
  <UiAccordion v-model="modelAccordion02" :items="accordion02" allowMultiple>
    <template #panel-0>아코디언 1의 패널 내용</template>
    <template #panel-1>아코디언 2의 패널 내용</template>
    <template #panel-2>아코디언 3의 패널 내용</template>
  </UiAccordion>
  <p style="margin-top:10px; font-size:0.9em; collor: var(--ui-color-text-secondary:)">열린 항목: {{ modelAccordion02 }}</p>
</div>


### 제목 영역 클릭 (headerClickable)
<div class="vp-raw">
  <UiAccordion v-model="modelAccordion03" :items="accordion03" headerClickable allowMultiple>
    <template #panel-0>아코디언3 1의 패널 내용</template>
    <template #panel-1>아코디언3 2의 패널 내용</template>
    <template #panel-2>아코디언3 3의 패널 내용</template>
  </UiAccordion>
  <p style="margin-top:10px; font-size:0.9em; collor: var(--ui-color-text-secondary:)">열린 항목: {{ modelAccordion03 }}</p>
</div>

## Props
| Prop | Type | Default | 설명 |
|---|---|---|---|


## Slots

| Slot | 설명 |
|---|---|

## Events

## 접근성
