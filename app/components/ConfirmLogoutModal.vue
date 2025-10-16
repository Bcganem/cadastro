<template>
  <!-- Modal Backdrop -->
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 overflow-y-auto"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      <!-- Background overlay -->
      <div class="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div
          class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
          @click="closeModal"
        ></div>

        <!-- Center modal -->
        <span class="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

        <!-- Modal Content -->
        <Transition
          enter-active-class="transition duration-300 ease-out"
          enter-from-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
          enter-to-class="opacity-100 translate-y-0 sm:scale-100"
          leave-active-class="transition duration-200 ease-in"
          leave-from-class="opacity-100 translate-y-0 sm:scale-100"
          leave-to-class="opacity-0 translate-y-4 sm:translate-y-0 sm:scale-95"
        >
          <div
            v-if="isOpen"
            class="inline-block align-bottom bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg sm:w-full sm:p-6"
          >
            <!-- Icon -->
            <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-warning-100">
              <svg
                class="h-6 w-6 text-warning-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.082 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
            </div>

            <!-- Content -->
            <div class="mt-3 text-center sm:mt-5">
              <h3 class="text-lg leading-6 font-medium text-text-primary" id="modal-title">
                Confirmar Logout
              </h3>
              <div class="mt-2">
                <p class="text-sm text-text-secondary">
                  Você realmente deseja sair do sistema? Será necessário fazer login novamente para acessar sua conta.
                </p>
              </div>
            </div>

            <!-- Actions -->
            <div class="mt-5 sm:mt-6 sm:grid sm:grid-cols-2 sm:gap-3 sm:grid-flow-row-dense">
              <BaseButton
                variant="warning"
                full-width
                :loading="isLoading"
                :disabled="isLoading"
                @click="confirmLogout"
                class="sm:col-start-2"
              >
                {{ isLoading ? 'Saindo...' : 'Sim, Sair' }}
              </BaseButton>

              <BaseButton
                variant="secondary"
                full-width
                :disabled="isLoading"
                @click="closeModal"
                class="mt-3 sm:mt-0 sm:col-start-1"
              >
                Cancelar
              </BaseButton>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
interface Props {
  isOpen: boolean
}

interface Emits {
  (e: 'close'): void
  (e: 'confirm'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Estados
const isLoading = ref(false)

// Métodos
const closeModal = () => {
  if (!isLoading.value) {
    emit('close')
  }
}

const confirmLogout = async () => {
  isLoading.value = true
  emit('confirm')
  // O loading será resetado quando o modal for fechado pelo componente pai
}

// Fechar modal com ESC
const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && !isLoading.value) {
    closeModal()
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('keydown', handleKeydown)
})

onUnmounted(() => {
  document.removeEventListener('keydown', handleKeydown)
})

// Reset loading quando modal fechar
watch(() => props.isOpen, (newVal) => {
  if (!newVal) {
    isLoading.value = false
  }
})
</script>