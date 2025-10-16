<template>
  <footer class="bg-secondary-800 text-surface-100">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Conteúdo principal do footer -->
      <div class="py-12">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <!-- Seção da empresa -->
          <div class="col-span-1 lg:col-span-2">
            <div class="flex items-center space-x-3 mb-4">
              <div class="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
                <span class="text-white font-bold text-lg">SC</span>
              </div>
              <span class="text-xl font-bold text-surface-50">
                Sistema de Cadastro
              </span>
            </div>
            <p class="text-surface-300 text-sm max-w-md leading-6">
              Solução moderna e eficiente para gerenciamento de usuários e cadastros. 
              Desenvolvido com as melhores tecnologias para garantir performance e segurança.
            </p>
            <div class="mt-6 flex space-x-4">
              <!-- Redes sociais (placeholder) -->
              <a
                href="#"
                class="text-surface-400 hover:text-orange-400 transition-colors duration-200"
                aria-label="GitHub"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/>
                </svg>
              </a>
              <a
                href="#"
                class="text-surface-400 hover:text-orange-400 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>

          <!-- Links úteis -->
          <div>
            <h3 class="text-surface-50 font-semibold text-sm uppercase tracking-wider mb-4">
              Navegação
            </h3>
            <ul class="space-y-3">
              <li>
                <NuxtLink
                  to="/"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  Início
                </NuxtLink>
              </li>
              <li>
                <NuxtLink
                  to="/novocadastro"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  Novo Cadastro
                </NuxtLink>
              </li>
              <li>
                <a
                  href="#"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  Usuários
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  Relatórios
                </a>
              </li>
            </ul>
          </div>

          <!-- Suporte -->
          <div>
            <h3 class="text-surface-50 font-semibold text-sm uppercase tracking-wider mb-4">
              Suporte
            </h3>
            <ul class="space-y-3">
              <li>
                <a
                  href="#"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  Documentação
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  FAQ
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  Contato
                </a>
              </li>
              <li>
                <a
                  href="#"
                  class="text-surface-300 hover:text-surface-50 text-sm transition-colors duration-200"
                >
                  Suporte Técnico
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Linha divisória -->
      <div class="border-t border-secondary-700">
        <div class="py-6 md:flex md:items-center md:justify-between">
          <!-- Copyright -->
          <div class="text-center md:text-left">
            <p class="text-surface-400 text-sm">
              © {{ currentYear }} Sistema de Cadastro. Todos os direitos reservados.
            </p>
          </div>

          <!-- Tecnologias -->
          <div class="mt-4 md:mt-0 text-center md:text-right">
            <p class="text-surface-400 text-sm">
              Desenvolvido com 
              <span class="text-orange-400 font-medium">Nuxt 4</span> e 
              <span class="text-accent-400 font-medium">Tailwind CSS</span>
            </p>
          </div>
        </div>
      </div>

      <!-- Informações adicionais -->
      <div class="border-t border-secondary-700 py-4">
        <div class="flex flex-col sm:flex-row justify-between items-center text-xs text-surface-500">
          <div class="mb-2 sm:mb-0">
            <span>Versão 1.0.0</span>
            <span class="mx-2">•</span>
            <span>Última atualização: {{ lastUpdate }}</span>
          </div>
          <div class="flex space-x-4">
            <a
              href="#"
              class="hover:text-surface-300 transition-colors duration-200"
            >
              Política de Privacidade
            </a>
            <a
              href="#"
              class="hover:text-surface-300 transition-colors duration-200"
            >
              Termos de Uso
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { computed } from 'vue'

// Data atual para copyright
const currentYear = computed(() => new Date().getFullYear())

// Data da última atualização (pode vir de uma API ou config)
const lastUpdate = computed(() => {
  const date = new Date()
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  })
})
</script>