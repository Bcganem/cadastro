<template>
  <div class="w-full">
    <!-- Label -->
    <label
      v-if="label"
      :for="inputId"
      :class="labelClasses"
    >
      {{ label }}
      <span v-if="required" class="text-error-500 ml-1">*</span>
    </label>

    <!-- Input Container -->
    <div class="relative">
      <!-- Prefix Icon Slot -->
      <div
        v-if="$slots.prefixIcon"
        class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
      >
        <slot name="prefixIcon" />
      </div>

      <!-- Input Field -->
      <input
        :id="inputId"
        ref="inputRef"
        :type="type"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :readonly="readonly"
        :required="required"
        :autocomplete="autocomplete"
        :class="inputClasses"
        @input="handleInput"
        @blur="handleBlur"
        @focus="handleFocus"
        @keydown="handleKeydown"
      >

      <!-- Suffix Icon Slot -->
      <div
        v-if="$slots.suffixIcon"
        class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
      >
        <slot name="suffixIcon" />
      </div>
    </div>

    <!-- Help Text -->
    <p
      v-if="helpText && !errorMessage"
      class="mt-2 text-sm text-muted-500"
    >
      {{ helpText }}
    </p>

    <!-- Error Message -->
    <p
      v-if="errorMessage"
      class="mt-2 text-sm text-error-600"
    >
      {{ errorMessage }}
    </p>

    <!-- Success Message -->
    <p
      v-if="successMessage"
      class="mt-2 text-sm text-success-600"
    >
      {{ successMessage }}
    </p>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, nextTick, useSlots } from 'vue'

interface Props {
  modelValue?: string | number
  type?: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search'
  label?: string
  placeholder?: string
  helpText?: string
  errorMessage?: string
  successMessage?: string
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'filled' | 'outlined'
  disabled?: boolean
  readonly?: boolean
  required?: boolean
  autocomplete?: string
  id?: string
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  type: 'text',
  size: 'md',
  variant: 'default',
  disabled: false,
  readonly: false,
  required: false,
  autocomplete: 'off'
})

interface Emits {
  'update:modelValue': [value: string | number]
  blur: [event: FocusEvent]
  focus: [event: FocusEvent]
  keydown: [event: KeyboardEvent]
}

const emit = defineEmits<Emits>()
const slots = useSlots()

const inputRef = ref<HTMLInputElement>()
const isFocused = ref(false)

// Generate unique ID for accessibility
const inputId = computed(() => {
  return props.id || `input-${Math.random().toString(36).substr(2, 9)}`
})

// Computed classes for label
const labelClasses = computed(() => {
  const baseClasses = [
    'block',
    'text-sm',
    'font-medium',
    'mb-2'
  ]

  const stateClasses = props.errorMessage 
    ? ['text-error-700']
    : props.successMessage
    ? ['text-success-700']
    : ['text-text-700']

  return [...baseClasses, ...stateClasses].join(' ')
})

// Computed classes for input
const inputClasses = computed(() => {
  const baseClasses = [
    'block',
    'w-full',
    'border',
    'rounded-lg',
    'transition-all',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-0',
    'placeholder:text-muted-400',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'readonly:bg-surface-100',
    'readonly:cursor-default'
  ]

  // Size variants
  const sizeClasses = {
    sm: ['px-3', 'py-2', 'text-sm'],
    md: ['px-4', 'py-3', 'text-base'],
    lg: ['px-5', 'py-4', 'text-lg']
  }

  // Variant styles
  const variantClasses = {
    default: ['bg-surface-50', 'border-border-200'],
    filled: ['bg-surface-100', 'border-transparent'],
    outlined: ['bg-transparent', 'border-border-300']
  }

  // State classes
  const stateClasses = props.errorMessage
    ? [
        'border-error-300',
        'focus:border-error-500',
        'focus:ring-error-500'
      ]
    : props.successMessage
    ? [
        'border-success-300',
        'focus:border-success-500',
        'focus:ring-success-500'
      ]
    : [
        'focus:border-primary-500',
        'focus:ring-primary-500'
      ]

  // Icon padding adjustments
  const iconClasses = []
  if (slots.prefixIcon) {
    iconClasses.push('pl-10')
  }
  if (slots.suffixIcon) {
    iconClasses.push('pr-10')
  }

  return [
    ...baseClasses,
    ...sizeClasses[props.size],
    ...variantClasses[props.variant],
    ...stateClasses,
    ...iconClasses
  ].join(' ')
})

// Event handlers
const handleInput = (event: Event) => {
  const target = event.target as HTMLInputElement
  const value = props.type === 'number' ? Number(target.value) : target.value
  emit('update:modelValue', value)
}

const handleBlur = (event: FocusEvent) => {
  isFocused.value = false
  emit('blur', event)
}

const handleFocus = (event: FocusEvent) => {
  isFocused.value = true
  emit('focus', event)
}

const handleKeydown = (event: KeyboardEvent) => {
  emit('keydown', event)
}

// Public methods
const focus = async () => {
  await nextTick()
  inputRef.value?.focus()
}

const blur = () => {
  inputRef.value?.blur()
}

const select = () => {
  inputRef.value?.select()
}

// Expose methods for parent component access
defineExpose({
  focus,
  blur,
  select,
  inputRef
})
</script>