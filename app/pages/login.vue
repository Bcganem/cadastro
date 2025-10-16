<template>
  <div class="min-h-screen bg-gradient-to-br from-background-50 via-surface-50 to-primary-50 flex items-center justify-center p-4">
    <LoginForm />
  </div>
</template>

<script setup lang="ts">
// Definir que esta página não usa layout
definePageMeta({
  layout: false
})

// Meta tags para SEO
useHead({
  title: 'Sistema de Cadastro - Login',
  meta: [
    { name: 'description', content: 'Faça login ou crie sua conta no Sistema de Cadastro' },
    { name: 'keywords', content: 'login, entrar, criar conta, cadastro, sistema' }
  ]
})

// Verificar se já está logado e redirecionar
const { isAuthenticated } = useAuth()

// Redirecionar se já estiver autenticado
watch(isAuthenticated, (newVal) => {
  if (newVal) {
    navigateTo('/')
  }
}, { immediate: true })
</script>