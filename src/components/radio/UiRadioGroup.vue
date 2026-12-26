<script lang="ts" setup>
  import UiRadio from './UiRadio.vue'

  type RadioItemProps = {
    value: string
    label?: string
    disabled?: boolean
  }

  type RadioGroupProps = {
    items: RadioItemProps[]
    disabled?: boolean
    name?: string
  }

  defineProps<RadioGroupProps>()

  const model = defineModel<string>()
</script>

<template>
  <div class="ui-radio-group" role="radiogroup">
    <UiRadio
      v-for="item in items"
      v-model="model"
      :key="item.value"
      :label="item.label"
      :value="item.value"
      :disabled="disabled || item.disabled"
      :name="name" />
  </div>
</template>
