<script lang="ts" setup>
  export type Orientation = 'horizontal' | 'vertical'

  defineProps<{
    tabListLabel: string
    orientation?: Orientation
  }>()
</script>

<template>
  <div class="ui-tab-list" :class="{ vertical: orientation === 'vertical' }">
    <ul class="tabs" role="tablist" :aria-label="tabListLabel" :aria-orientation="orientation">
      <slot />
    </ul>
  </div>
</template>
