<script lang="ts" setup>
  import { computed, useAttrs, useId } from 'vue'

  type CheckboxProps = {
    disabled?: boolean
    id?: string
    indeterminate?: boolean
    label?: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  }

  defineOptions({ inheritAttrs: false })
  const props = withDefaults(defineProps<CheckboxProps>(), {
    size: 'md',
  })

  const attrs = useAttrs()
  const checkboxAttrs = computed(() => {
    const { class: _class, style: _style, ...rest } = attrs
    return rest
  })

  const autoId = useId()
  const inputId = computed(() => props.id ?? autoId)

  const model = defineModel<boolean>('checked', { default: false })

  // 기본 슬롯: 아이콘 등 마크업이 필요한 레이블. 없으면 label prop 문자열을 표시
  defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <div :class="['ui-checkbox', size, attrs.class]" :style="attrs.style">
    <input
      v-bind="checkboxAttrs"
      v-model="model"
      type="checkbox"
      :disabled="disabled"
      :id="inputId"
      :indeterminate="indeterminate" />
    <label v-if="$slots.default || label" :for="inputId">
      <slot>{{ label }}</slot>
    </label>
  </div>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/checkbox';
</style>
