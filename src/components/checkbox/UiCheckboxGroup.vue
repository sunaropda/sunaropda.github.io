<script lang="ts" setup>
  import { useId } from 'vue'
  import UiCheckbox from './UiCheckbox.vue'

  type CheckboxItemProps = {
    value: string
    label?: string
    disabled?: boolean
  }

  type CheckboxGroupProps = {
    items: CheckboxItemProps[]
    disabled?: boolean
  }

  defineProps<CheckboxGroupProps>()
  const groupId = useId()
  const model = defineModel<string[]>({ default: () => [] })

  function toggle(value: string, checked: boolean) {
    model.value = checked ? [...model.value, value] : model.value.filter((v) => v !== value)
  }
</script>

<template>
  <div class="ui-checkbox-group" role="group">
    <UiCheckbox
      v-for="item in items"
      :key="item.value"
      :id="`${groupId}-${item.value}`"
      :label="item.label"
      :disabled="disabled || item.disabled"
      :checked="model.includes(item.value)"
      @update:checked="(checked) => toggle(item.value, checked)" />
  </div>
</template>
