<script lang="ts" setup>
  defineProps<{
    id: string
    panelId: string
    selected: boolean
    disabled?: boolean
  }>()

  const emit = defineEmits<{
    select: []
  }>()
</script>

<template>
  <li role="presentation">
    <button
      type="button"
      role="tab"
      class="tab-button"
      :id="id"
      :aria-controls="panelId"
      :aria-selected="selected"
      :disabled="disabled"
      @click="emit('select')">
      <slot />
    </button>
  </li>
</template>
