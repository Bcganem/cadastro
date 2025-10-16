<template>
  <header class="bg-surface-50 border-b border-border-200 shadow-sm">
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex justify-between items-center h-16">
        <!-- Logo e título -->
        <div class="flex items-center">
          <NuxtLink
            to="/"
            class="flex items-center space-x-3 text-text-800 hover:text-orange-600 transition-colors duration-200"
            @click="setActiveLink('home')"
          >
            <div class="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-sm">SC</span>
            </div>
            <span class="text-xl font-bold text-gradient-orange">
              Sistema de Cadastro
            </span>
          </NuxtLink>
        </div>

        <!-- Menu Desktop - Atualizado -->
        <div class="hidden md:flex items-center space-x-8">
          <NuxtLink
            to="/"
            :class="linkClasses"
            @click="setActiveLink('home')"
          >
            Início
          </NuxtLink>
          
          <button
            class="text-secondary hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
          >
            Usuários
          </button>
          
          <button
            class="text-secondary hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200"
          >
            Relatórios
          </button>

          <!-- Área do usuário logado -->
          <div v-if="isAuthenticated" class="flex items-center space-x-4">
            <!-- Informações do usuário -->
            <div class="flex items-center space-x-3 px-3 py-2 bg-orange-50 rounded-lg border border-orange-200">
              <div class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
                <span class="text-white font-bold text-sm">{{ userName.charAt(0).toUpperCase() }}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-sm font-medium text-orange-700">{{ userName }}</span>
                <span class="text-xs text-orange-600">Logado</span>
              </div>
            </div>

            <!-- Botão de Logout -->
            <BaseButton
              variant="secondary"
              size="sm"
              @click="handleDirectLogout"
              title="Fazer logout do sistema"
              class="border-orange-500 text-orange-500 hover:bg-orange-50 hover:border-orange-600 hover:text-orange-600"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Sair
            </BaseButton>
          </div>

          <!-- Botão de ação - Link para Login (só aparece quando não logado) -->
          <BaseButton
            v-else
            variant="primary"
            size="sm"
            @click="handleNewUser"
            title="Fazer login ou criar conta"
            class="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 focus:ring-orange-400 border-orange-500"
          >
            + Entrar
          </BaseButton>
        </div>

        <!-- Botão Menu Mobile -->
        <div class="md:hidden">
          <button
            type="button"
            class="text-text-600 hover:text-text-800 hover:bg-surface-100 p-2 rounded-md transition-colors duration-200"
            @click="toggleMobileMenu"
            aria-expanded="false"
            aria-controls="mobile-menu"
          >
            <span class="sr-only">Abrir menu principal</span>
            <svg
              class="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                v-if="!isMobileMenuOpen"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M4 6h16M4 12h16M4 18h16"
              />
              <path
                v-else
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>
      </div>

      <!-- Menu Mobile -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 scale-95"
        enter-to-class="opacity-100 scale-100"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 scale-100"
        leave-to-class="opacity-0 scale-95"
      >
        <div
          v-show="isMobileMenuOpen"
          id="mobile-menu"
          class="md:hidden"
        >
          <div class="px-2 pt-2 pb-3 space-y-1 bg-surface-100 border-t border-border-200">
            <!-- Informações do usuário mobile -->
            <div v-if="isAuthenticated" class="px-3 py-4 bg-orange-50 rounded-lg border border-orange-200 mb-3">
              <div class="flex items-center space-x-3">
                <div class="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center">
                  <span class="text-white font-bold">{{ userName.charAt(0).toUpperCase() }}</span>
                </div>
                <div class="flex flex-col">
                  <span class="text-sm font-medium text-orange-700">{{ userName }}</span>
                  <span class="text-xs text-orange-600">Usuário logado</span>
                </div>
              </div>
            </div>

            <NuxtLink
              to="/"
              class="block px-3 py-2 text-base font-medium text-secondary hover:text-orange-600 hover:bg-surface-200 rounded-md transition-colors duration-200"
              @click="closeMobileMenu"
            >
              Início
            </NuxtLink>
            
            <button
              class="block w-full text-left px-3 py-2 text-base font-medium text-secondary hover:text-orange-600 hover:bg-surface-200 rounded-md transition-colors duration-200"
            >
              Usuários
            </button>
            
            <button
              class="block w-full text-left px-3 py-2 text-base font-medium text-secondary hover:text-orange-600 hover:bg-surface-200 rounded-md transition-colors duration-200"
            >
              Relatórios
            </button>

            <div class="pt-3 space-y-2">
              <!-- Botão de Logout Mobile - Só aparece quando logado -->
              <BaseButton
                v-if="isAuthenticated"
                variant="secondary"
                size="sm"
                full-width
                @click="handleDirectLogout"
                class="border-orange-500 text-orange-500 hover:bg-orange-50"
              >
                <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                </svg>
                Sair
              </BaseButton>

              <!-- Botão de Login Mobile - Só aparece quando não logado -->
              <BaseButton
                v-else
                variant="primary"
                size="sm"
                full-width
                @click="handleNewUser"
                class="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 focus:ring-orange-400"
              >
                + Entrar
              </BaseButton>
            </div>
          </div>
        </div>
      </Transition>
    </nav>

    <!-- Modal de confirmação de logout -->
    <ConfirmLogoutModal
      :is-open="showLogoutModal"
      @close="closeLogoutModal"
      @confirm="confirmLogout"
    />
  </header>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Composable de autenticação
const { isAuthenticated, logout, user } = useAuth()

// Estados reativos
const isMobileMenuOpen = ref(false)
const activeLink = ref('home')
const showLogoutModal = ref(false)

// Computed para nome do usuário
const userName = computed(() => {
  if (!user.value) return ''
  
  // Tentar pegar o nome do metadata primeiro
  const name = user.value.user_metadata?.name || user.value.user_metadata?.full_name
  if (name) return name
  
  // Se não tiver nome, usar o email
  return user.value.email || 'Usuário'
})

// Classes dinâmicas para links
const linkClasses = computed(() => {
  return 'text-secondary hover:text-orange-600 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200'
})

// Métodos
const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

const closeMobileMenu = () => {
  isMobileMenuOpen.value = false
}

const setActiveLink = (link: string) => {
  activeLink.value = link
  closeMobileMenu()
}

const handleNewUser = () => {
  closeMobileMenu()
  
  // Se usuário não está logado, navegar para login
  if (!isAuthenticated.value) {
    navigateTo('/login')
  }
}

// Fechar modal de logout
const closeLogoutModal = () => {
  showLogoutModal.value = false
}

// Confirmar logout
const confirmLogout = async () => {
  try {
    await logout()
    showLogoutModal.value = false
    // O logout já redireciona para /login automaticamente
  } catch (error) {
    console.error('Erro ao fazer logout:', error)
    showLogoutModal.value = false
  }
}

// Logout direto (sem confirmação)
const handleDirectLogout = async () => {
  try {
    closeMobileMenu()
    await logout()
    // O logout já redireciona para /login automaticamente
  } catch (error) {
    console.error('Erro ao fazer logout:', error)
  }
}

// Fechar menu ao clicar fora (opcional)
const handleClickOutside = (event: Event) => {
  const target = event.target as HTMLElement
  const mobileMenu = document.getElementById('mobile-menu')
  
  if (mobileMenu && !mobileMenu.contains(target) && isMobileMenuOpen.value) {
    closeMobileMenu()
  }
}

// Lifecycle
onMounted(() => {
  document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside)
})
</script>