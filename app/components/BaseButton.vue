<template>
  <button
    :type="type"
    :disabled="disabled"
    :class="buttonClasses"
    @click="handleClick"
  >
    <span
      v-if="loading"
      class="inline-block w-4 h-4 mr-2 border-2 border-current border-t-transparent rounded-full animate-spin"
      aria-hidden="true"
    ></span>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost' | 'success' | 'warning' | 'error'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  loading?: boolean
  fullWidth?: boolean
  rounded?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  loading: false,
  fullWidth: false,
  rounded: false
})

interface Emits {
  click: [event: MouseEvent]
}

const emit = defineEmits<Emits>()

const buttonClasses = computed(() => {
  const baseClasses = [
    'inline-flex',
    'items-center',
    'justify-center',
    'font-medium',
    'transition-all',
    'duration-200',
    'focus:outline-none',
    'focus:ring-2',
    'focus:ring-offset-2',
    'disabled:opacity-50',
    'disabled:cursor-not-allowed',
    'disabled:pointer-events-none'
  ]

  // Variantes de cor
  const variantClasses = {
    primary: [
      'bg-primary-600',
      'hover:bg-primary-700',
      'active:bg-primary-800',
      'text-white',
      'shadow-sm',
      'hover:shadow-md',
      'focus:ring-primary-500'
    ],
    secondary: [
      'bg-surface-100',
      'hover:bg-surface-200',
      'active:bg-surface-300',
      'text-text-700',
      'border',
      'border-border-300',
      'hover:border-border-400',
      'focus:ring-secondary-500'
    ],
    accent: [
      'bg-accent-600',
      'hover:bg-accent-700',
      'active:bg-accent-800',
      'text-white',
      'shadow-sm',
      'hover:shadow-md',
      'focus:ring-accent-500'
    ],
    ghost: [
      'text-text-600',
      'hover:text-text-800',
      'hover:bg-surface-100',
      'active:bg-surface-200',
      'focus:ring-primary-500'
    ],
    success: [
      'bg-success-600',
      'hover:bg-success-700',
      'active:bg-success-800',
      'text-white',
      'shadow-sm',
      'hover:shadow-md',
      'focus:ring-success-500'
    ],
    warning: [
      'bg-warning-600',
      'hover:bg-warning-700',
      'active:bg-warning-800',
      'text-white',
      'shadow-sm',
      'hover:shadow-md',
      'focus:ring-warning-500'
    ],
    error: [
      'bg-error-600',
      'hover:bg-error-700',
      'active:bg-error-800',
      'text-white',
      'shadow-sm',
      'hover:shadow-md',
      'focus:ring-error-500'
    ]
  }

  // Tamanhos
  const sizeClasses = {
    sm: ['px-3', 'py-1.5', 'text-sm'],
    md: ['px-4', 'py-2.5', 'text-sm'],
    lg: ['px-6', 'py-3', 'text-base'],
    xl: ['px-8', 'py-4', 'text-lg']
  }

  // Bordas arredondadas
  const roundedClasses = props.rounded 
    ? ['rounded-full'] 
    : ['rounded-lg']

  // Largura total
  const widthClasses = props.fullWidth ? ['w-full'] : []

  return [
    ...baseClasses,
    ...variantClasses[props.variant],
    ...sizeClasses[props.size],
    ...roundedClasses,
    ...widthClasses
  ].join(' ')
})

const handleClick = (event: MouseEvent) => {
  if (!props.disabled && !props.loading) {
    emit('click', event)
  }
}
</script>