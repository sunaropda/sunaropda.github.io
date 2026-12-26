<script setup lang="ts">
  import {ref} from 'vue'
  import UiTabs from '@/components/tabs/UiTabs.vue'

  const tab01Current = ref<string>('t1')
  const tabs01 = ref([
    {id: 't1', tabLabel: '탭 버튼1'},
    {id: 't2', tabLabel: '탭 버튼2'},
    {id: 't3', tabLabel: '탭 버튼3'},
    {id: 't4', tabLabel: '탭 버튼4', disabled: true},
  ])
</script>

# UiTabs
tabs

## 기본 사용법
```vue
<script setup lang="ts">
  import {ref} from 'vue'
  import UiTabs from '@/components/tabs/UiTabs.vue'

  const current = ref<string>('t1')
  const tabs = ref([
    {id: 't1', tabLabel: '탭 버튼1'},
    {id: 't2', tabLabel: '탭 버튼2'},
    {id: 't3', tabLabel: '탭 버튼3'},
    {id: 't4', tabLabel: '탭 버튼4', disabled: true},
  ])
</script>

<template>
  <UiTabs :tabs="tabs" v-model="current" tab-list-label="탭 메뉴 예시1">
    <template #tab-t1>
      {{tabs[0].tabLabel}} <span style="color:red">[아이콘]</span>
    </template>
    <template #panel-t1>탭 패널 내용1</template>
    <template #panel-t2>탭 패널 내용2</template>
    <template #panel-t3>탭 패널 내용3</template>
    <template #panel-t4>탭 패널 내용4</template>
  </UiTabs>
</template>
```

## Examples
<div class="vp-raw">
  <UiTabs :tabs="tabs01" v-model="tab01Current" tab-list-label="탭 메뉴 예시1">
    <template #tab-t1>
      {{tabs01[0].tabLabel}} <span style="color:red">[슬롯사용 예시]</span>
    </template>
    <template #panel-t1>탭 패널 내용1</template>
    <template #panel-t2>탭 패널 내용2</template>
    <template #panel-t3>탭 패널 내용3</template>
    <template #panel-t4>탭 패널 내용4</template>
  </UiTabs>
</div>

## Props
| Prop | Type | Default | 설명 |
|---|---|---|---|


## Slots

| Slot | 설명 |
|---|---|

## Events

## 접근성
