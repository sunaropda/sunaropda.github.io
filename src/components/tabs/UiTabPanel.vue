<script lang="ts" setup>
  defineProps<{
    id: string
    tabId: string
    selected: boolean
  }>()
</script>

<template>
  <div class="ui-tabpanel" role="tabpanel" :id="id" :aria-labelledby="tabId" :hidden="!selected">
    <slot />
  </div>
</template>
