export const useNotification = () => {
  const showSuccess = (message: string) => {
    if (process.client) {
      createToast(message, 'success')
    }
  }

  const showError = (message: string) => {
    if (process.client) {
      createToast(message, 'error')
    }
  }

  return {
    showSuccess,
    showError
  }
}

// Função para criar toast customizado simples
function createToast(message: string, type: 'success' | 'error') {
  if (typeof document === 'undefined') return

  const toastContainer = document.getElementById('toast-container') || createToastContainer()
  
  const toast = document.createElement('div')
  const isSuccess = type === 'success'
  
  toast.className = `
    flex items-center p-4 mb-4 rounded-lg shadow-lg text-white transform transition-all duration-300 ease-in-out
    ${isSuccess ? 'bg-green-500 border-l-4 border-green-600' : 'bg-red-500 border-l-4 border-red-600'}
  `.trim()
  
  toast.innerHTML = `
    <span class="mr-3 text-lg font-bold">${isSuccess ? '✓' : '✕'}</span>
    <span class="flex-1">${message}</span>
    <button class="ml-3 text-white hover:text-gray-200" onclick="this.parentElement.remove()">
      <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
        <path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/>
      </svg>
    </button>
  `
  
  toastContainer.appendChild(toast)
  
  // Auto remove após 5 segundos
  setTimeout(() => {
    if (toast.parentElement) {
      toast.style.transform = 'translateX(100%)'
      toast.style.opacity = '0'
      setTimeout(() => toast.remove(), 300)
    }
  }, 5000)
}

function createToastContainer() {
  const container = document.createElement('div')
  container.id = 'toast-container'
  container.className = 'fixed top-4 right-4 z-50 w-96 max-w-sm'
  document.body.appendChild(container)
  return container
}