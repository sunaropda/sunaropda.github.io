<script lang="ts" setup>
  import { computed, useAttrs, useId, useTemplateRef } from 'vue'

  type InputTypeProps = 'text' | 'password' | 'email' | 'search' | 'tel' | 'url'
  type TextFieldProps = {
    id?: string
    label?: string
    type?: InputTypeProps
    disabled?: boolean
    readonly?: boolean
    invalid?: boolean
    required?: boolean
    helperMessage?: string
    invalidMessage?: string
    horizontalLabel?: boolean
    horizontalLabelWidth?: number
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  }

  defineSlots<{
    label?: () => unknown
    helperSlot?: () => unknown
  }>()

  const props = withDefaults(defineProps<TextFieldProps>(), {
    size: 'md',
    horizontalLabelWidth: 80,
  })
  const model = defineModel<string>()

  /* --- inheritAttrs --- */
  defineOptions({ inheritAttrs: false })

  const attrs = useAttrs()
  const inputAttrs = computed(() => {
    const { class: _class, style: _style, 'aria-describedby': _describedby, ...rest } = attrs
    return rest
  })

  /* --- id: label, input --- */
  const autoId = useId()
  const inputId = computed(() => props.id ?? autoId)

  /* --- helper text --- */
  const helperId = computed(() => `helper-${useId()}`)
  const invalidId = computed(() => `invalid-${useId()}`)

  const showInvalid = computed(() => Boolean(props.invalid && props.invalidMessage))
  const showHelper = computed(() => Boolean(props.helperMessage) && !showInvalid.value)

  // 사용처에서 넘긴 aria-describedby와 지금 보이는 메시지의 id를 합침
  const describedby = computed(() => {
    const ids = [attrs['aria-describedby'], showHelper.value && helperId.value, showInvalid.value && invalidId.value]
    return ids.filter(Boolean).join(' ') || undefined
  })

  /* --- inputRef --- */
  const inputRef = useTemplateRef<HTMLInputElement>('inputRef')

  defineExpose({
    focus: () => inputRef.value?.focus(),
    el: inputRef, // <input> DOM이 직접 필요할 때 사용
  })

  /* --- 입력 내용 삭제 --- */
  const isClearable = computed(
    () => !props.disabled && !props.readonly && model.value !== undefined && model.value.length > 0
  )

  function clear() {
    model.value = ''
    inputRef.value?.focus()
  }
</script>

<template>
  <div :class="['ui-text-field', `height-${size}`, { horizontal: horizontalLabel }]" :style="attrs.style">
    <label
      v-if="label || $slots.label"
      :for="inputId"
      class="label-text"
      :style="{ '--label-width': `${horizontalLabelWidth}px` }">
      <slot name="label">{{ label }}</slot>
      <span v-if="required" class="required-icon" aria-hidden="true">*</span>
    </label>

    <div class="ui-input-wrap">
      <div :class="['ui-input', { invalid }, { disabled }, { readonly }, attrs.class]">
        <input
          v-bind="inputAttrs"
          v-model="model"
          ref="inputRef"
          :type="type"
          :id="inputId"
          :disabled="disabled"
          :readonly="readonly"
          :aria-invalid="invalid ? invalid : undefined"
          :aria-required="required ? required : undefined"
          :aria-describedby="describedby" />
        <button
          v-if="isClearable"
          type="button"
          class="clear-button"
          aria-label="입력 내용 삭제"
          @mousedown.prevent
          @click="clear">
          <span class="icon"></span>
        </button>
      </div>

      <slot name="helperSlot">
        <div v-if="showHelper || showInvalid" class="helper-text">
          <p v-if="showHelper" class="helper-message" :id="helperId">{{ helperMessage }}</p>
          <p v-if="showInvalid" class="invalid-message" :id="invalidId">{{ invalidMessage }}</p>
        </div>
      </slot>
    </div>
  </div>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/input';
</style>
