<script lang="ts" setup>
  import { useId } from 'vue'

  type AccordionItem = {
    id: string
    title: string
  }

  const props = defineProps<{
    items: AccordionItem[]
    allowMultiple?: boolean
    headerClickable?: boolean
  }>()

  const emit = defineEmits<{
    (e: 'toggle', id: string): void
  }>()

  const autoId = useId()
  const accordionId = (id: string) => `accordion-${autoId}-${id}`
  const titleId = (id: string) => `${accordionId(id)}-title`

  const expandedIds = defineModel<string[]>({ default: () => [] })
  const isExpanded = (id: string) => expandedIds.value.includes(id)

  function toggle(id: string) {
    if (isExpanded(id)) {
      // 닫기
      expandedIds.value = expandedIds.value.filter((item) => item !== id)
    } else {
      // 열기
      expandedIds.value = props.allowMultiple ? [...expandedIds.value, id] : [id]
    }

    emit('toggle', id)
  }
</script>

<template>
  <div :class="['ui-accordions', { 'header-clickable': headerClickable }]">
    <div v-for="item in items" :key="item.id" :id="accordionId(item.id)" class="accordion-item">
      <div class="accordion-header">
        <div class="title" :id="titleId(item.id)">
          <button v-if="headerClickable" type="button" :aria-expanded="isExpanded(item.id)" @click="toggle(item.id)">
            <slot :name="`title-${item.id}`">
              <p class="text">{{ item.title }}</p>
            </slot>
          </button>
          <template v-else>
            <slot :name="`title-${item.id}`">
              <p class="text">{{ item.title }}</p>
            </slot>
          </template>
        </div>
        <button
          v-if="!headerClickable"
          type="button"
          class="toggle-button"
          :aria-labelledby="titleId(item.id)"
          :aria-expanded="isExpanded(item.id)"
          @click="toggle(item.id)"></button>
      </div>
      <div class="accordion-panel" :hidden="!isExpanded(item.id)">
        <slot :name="`panel-${item.id}`" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/accordion';
</style>
