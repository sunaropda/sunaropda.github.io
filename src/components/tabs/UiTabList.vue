<script lang="ts" setup>
  defineProps<{
    tabListLabel: string
  }>()
</script>

<template>
  <div class="ui-tabs">
    <ul class="tab-list" role="tablist" :aria-label="tabListLabel">
      <slot />
    </ul>
  </div>
</template>
