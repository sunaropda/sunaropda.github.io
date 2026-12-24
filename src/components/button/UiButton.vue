<script lang="ts" setup>
  import { computed } from 'vue'

  type AnchorTagProps = {
    tag: 'a'
    href: string
  }

  type ButtonTagProps = {
    tag?: 'button'
    href?: never
  }

  type IconButtonProps = {
    iconButton: true
    ariaLabel: string
  }

  type TextButtonProps = {
    iconButton?: false
    ariaLabel?: never
  }

  type ButtonCommonProps = {
    appearance?: 'outlined' | 'filled' | 'ghost'
    color?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger'
    disabled?: boolean
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  }

  type ButtonProps = ButtonCommonProps & (AnchorTagProps | ButtonTagProps) & (IconButtonProps | TextButtonProps)

  const props = withDefaults(defineProps<ButtonProps>(), {
    appearance: 'outlined',
    color: 'primary',
    size: 'md',
  })

  const element = computed(() => props.tag ?? 'button')
  const isLink = computed(() => element.value === 'a')
  const isHref = computed(() => (isLink.value && !props.disabled ? props.href : undefined))
</script>

<template>
  <component
    :is="element"
    :class="['ui-button', appearance, color, size, { 'icon-only': iconButton }]"
    :href="isHref"
    :type="isLink ? undefined : 'button'"
    :tabindex="isLink && disabled ? -1 : undefined"
    :disabled="isLink ? undefined : disabled"
    :aria-disabled="disabled || undefined"
    :aria-label="ariaLabel">
    <span v-if="$slots.default"><slot /></span>
  </component>
</template>

<style lang="scss" scoped>
  @use '@/styles/02_components/button';
</style>
