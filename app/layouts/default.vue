<template>
  <div class="min-h-screen flex flex-col bg-background-50">
    <!-- Header -->
    <TheHeader />
    
    <!-- Conteúdo principal com padding -->
    <main class="flex-1 px-4 sm:px-6 lg:px-8">
      <div class="max-w-7xl mx-auto">
        <slot />
      </div>
    </main>
    
    <!-- Footer -->
    <TheFooter />
  </div>
</template>

<script setup lang="ts">
// Layout padrão do sistema
// Este layout será aplicado automaticamente a todas as páginas
// que não especificarem um layout diferente

// Meta tags globais para o layout
useHead({
  htmlAttrs: {
    lang: 'pt-BR'
  },
  meta: [
    { charset: 'utf-8' },
    { name: 'viewport', content: 'width=device-width, initial-scale=1' },
    { name: 'author', content: 'Sistema de Cadastro' },
    { name: 'robots', content: 'index, follow' }
  ],
  link: [
    { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
  ]
})
</script>