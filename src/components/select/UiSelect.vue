<script lang="ts" setup>
  import { computed, onMounted, onUnmounted, ref, useId, useTemplateRef } from 'vue'

  type Orientation = 'horizontal' | 'vertical'
  type FormHeight = 'xs' | 'sm' | 'md' | 'lg' | 'xl'

  type OptionItem = {
    id: string
    label: string
    disabled?: boolean
  }

  const props = withDefaults(
    defineProps<{
      id?: string
      disabled?: boolean
      horizontalLabelWidth?: number
      label?: string
      options: OptionItem[]
      orientation?: Orientation
      placeholder?: string
      selectLabel?: string
      size?: FormHeight
    }>(),
    {
      horizontalLabelWidth: 80,
      orientation: 'vertical',
      placeholder: '선택하세요',
      size: 'md',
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

  // 목록 열때 시작 위치 정하기
  const activeId = ref<string>()

  function openList() {
    activeId.value = focusableId.value
    isExpanded.value = true
  }

  function toggle() {
    if (isExpanded.value) isExpanded.value = false
    else openList()
  }

  const selectedOption = computed(() => props.options.find((option) => option.id === selectedId.value))
  const displayText = computed(() => selectedOption.value?.label ?? props.placeholder)

  const autoId = useId()
  const optionId = (id: string) => `option-${autoId}-${id}`
  const listboxId = `listbox-${autoId}`
  const selectfieldId = computed(() => props.id || `selectfield-${autoId}`)

  /* --- 외부영역 클릭 시 닫힘 --- */
  const selectRef = useTemplateRef('selectRef')

  function handleClickOutside(event: PointerEvent) {
    if (!selectRef.value?.contains(event.target as Node)) {
      isExpanded.value = false
    }
  }

  function handleKeydownEsc(event: KeyboardEvent) {
    if (event.key === 'Escape' && isExpanded.value) {
      isExpanded.value = false
    }
  }

  onMounted(() => {
    window.addEventListener('click', handleClickOutside)
    window.addEventListener('keydown', handleKeydownEsc)
  })

  onUnmounted(() => {
    window.removeEventListener('click', handleClickOutside)
    window.removeEventListener('keydown', handleKeydownEsc)
  })

  /* --- 방향키로 제어 --- */
  const enabledOptions = computed(() => props.options.filter((option) => !option.disabled))

  const focusableId = computed<string | undefined>(() => {
    const selectedItem = enabledOptions.value.find((option) => option.id === selectedId.value)
    return selectedItem?.id ?? enabledOptions.value[0]?.id
  })

  function handleKeydown(event: KeyboardEvent) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return

    // 닫혀 있으면 열기만 함
    if (!isExpanded.value) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(event.key)) {
        event.preventDefault()
        openList()
      }
      return
    }

    const items = enabledOptions.value
    const currentIndex = items.findIndex((item) => item.id === activeId.value)
    let nextIndex: number

    switch (event.key) {
      case 'Enter':
      case ' ': {
        event.preventDefault()
        const activeOption = items[currentIndex]
        if (activeOption) selectOption(activeOption)
        return
      }

      case 'ArrowDown':
        nextIndex = (currentIndex + 1) % items.length
        break
      case 'ArrowUp':
        nextIndex = (currentIndex - 1 + items.length) % items.length
        break
      case 'Home':
        nextIndex = 0
        break
      case 'End':
        nextIndex = items.length - 1
        break
      default:
        return
    }

    const nextOption = items[nextIndex]
    if (!nextOption) return

    event.preventDefault()
    activeId.value = nextOption.id
  }
</script>

<template>
  <div class="ui-selectfield" :class="[`height-${size}`, { 'is-horizontal': orientation === 'horizontal' }]">
    <label
      v-if="label || $slots.label"
      :for="selectfieldId"
      class="label-text"
      :style="{ '--label-width': `${horizontalLabelWidth}px` }">
      <slot name="label">{{ label }}</slot>
    </label>

    <div
      ref="selectRef"
      :class="['ui-select', { 'is-expanded': isExpanded }, { 'is-placeholder': !selectedOption }]"
      @keydown="handleKeydown">
      <div class="select-trigger">
        <button
          type="button"
          role="combobox"
          class="trigger-button"
          :id="selectfieldId"
          :aria-activedescendant="isExpanded && activeId ? optionId(activeId) : undefined"
          :aria-controls="listboxId"
          :aria-expanded="isExpanded"
          :aria-label="selectLabel ?? label"
          aria-haspopup="listbox"
          :disabled="disabled"
          @blur="isExpanded = false"
          @click="toggle"
          @keyup.space.prevent>
          <span>{{ displayText }}</span>
        </button>
      </div>

      <div class="select-options" :hidden="!isExpanded">
        <ul role="listbox" :id="listboxId" :aria-label="selectLabel ?? label" @mousedown.prevent>
          <li
            role="option"
            v-for="option in options"
            :key="option.id"
            :id="optionId(option.id)"
            :class="['option', { 'is-active': option.id === activeId }]"
            :aria-selected="isSelected(option.id)"
            :aria-disabled="option.disabled"
            @click="selectOption(option)">
            <div class="option-text">{{ option.label }}</div>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/select';
</style>
