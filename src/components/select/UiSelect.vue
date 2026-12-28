<script lang="ts" setup>
  import { computed, ref, useId } from 'vue'

  type OptionItem = {
    id: string
    label: string
    disabled?: boolean
  }

  const props = withDefaults(
    defineProps<{
      options: OptionItem[]
      placeholder?: string
      selectLabel?: string
      disabled?: boolean
    }>(),
    {
      placeholder: '선택하세요',
    }
  )

  const selectedId = defineModel<string>({ default: '' })
  const isSelected = (id: string) => selectedId.value === id
  const emit = defineEmits<{
    (e: 'select', item: OptionItem): void
  }>()

  function selectOption(item: OptionItem) {
    if (item.disabled) return

    selectedId.value = item.id
    isExpanded.value = false

    emit('select', item)
  }

  const isExpanded = ref(false)
  function toggle() {
    isExpanded.value = !isExpanded.value
  }

  const selectedOption = computed(() => props.options.find((option) => option.id === selectedId.value))
  const displayText = computed(() => selectedOption.value?.label ?? props.placeholder)

  const autoId = useId()
  const optionId = (id: string) => `option-${autoId}-${id}`
</script>

<template>
  <div
    :class="['ui-select', { 'is-expanded': isExpanded }, { 'is-placeholder': !selectedOption }]"
    :aria-label="selectLabel">
    <div class="select-trigger">
      <button type="button" class="trigger-button" @click="toggle" :aria-expanded="isExpanded" :disabled="disabled">
        {{ displayText }}
      </button>
    </div>
    <div class="select-options" :hidden="!isExpanded">
      <ul role="listbox">
        <li
          role="option"
          v-for="option in options"
          :key="option.id"
          :id="optionId(option.id)"
          class="option"
          :aria-selected="isSelected(optionId(option.id))"
          :aria-disabled="option.disabled"
          @click="selectOption(option)">
          <div class="option-text">{{ option.label }}</div>
        </li>
      </ul>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/select';
</style>
