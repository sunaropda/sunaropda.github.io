<script lang="ts" setup>
  import { computed, useAttrs, useId } from 'vue'

  type RadioProps = {
    disabled?: boolean
    id?: string
    label?: string
    value: string
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  }

  defineOptions({ inheritAttrs: false })
  const props = defineProps<RadioProps>()

  const autoId = useId()
  const inputId = computed(() => props.id ?? autoId)

  const attrs = useAttrs()
  const radioAttrs = computed(() => {
    const { class: _class, style: _style, ...rest } = attrs
    return rest
  })

  const model = defineModel<string>()

  defineSlots<{ default?: () => unknown }>()
</script>

<template>
  <div :class="['ui-radio', size, attrs.class]" :style="attrs.style">
    <input
      v-bind="radioAttrs"
      v-model="model"
      type="radio"
      :disabled="disabled"
      :id="inputId"
      :value="value" />
    <label v-if="$slots.default || label" :for="inputId">
      <slot>{{ label }}</slot>
    </label>
  </div>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/radio';
</style>
