<template>
  <div class="min-h-screen bg-surface-50">
    <!-- Loading state -->
    <div v-if="loading" class="flex items-center justify-center min-h-screen">
      <div class="flex items-center space-x-3">
        <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
        <span class="text-text-secondary">Carregando...</span>
      </div>
    </div>

    <!-- Dashboard para usuários autenticados -->
    <div v-else-if="isAuthenticated" class="py-8">
      <!-- Header -->
      <div class="mb-8">
        <div class="flex items-center justify-between">
          <div>
            <h1 class="text-3xl font-bold text-text-primary">
              Funcionários
            </h1>
            <p class="mt-1 text-text-secondary">
              Gerencie os funcionários do sistema
            </p>
          </div>
          <div>
            <BaseButton 
              variant="primary"
              @click="adicionarFuncionario"
              class="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 focus:ring-orange-400"
            >
              <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Novo Funcionário
            </BaseButton>
          </div>
        </div>
      </div>

      <!-- Tabela de Funcionários -->
      <FuncionariosTable 
        @deletar="deletarFuncionario"
        @editar="editarFuncionario"
      />
    </div>

    <!-- Estado de erro -->
    <div v-else class="flex items-center justify-center min-h-screen">
      <div class="text-center">
        <h1 class="text-2xl font-bold text-error-600 mb-2">
          Acesso Negado
        </h1>
        <p class="text-text-secondary mb-4">
          Você precisa estar logado para acessar esta página
        </p>
        <BaseButton @click="$router.push('/login')">
          Fazer Login
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario } from '~/types/funcionario'

// Verificar autenticação
const { user, isAuthenticated, loading, initialize } = useAuth()

// Composable para gerenciar funcionários
const { excluirFuncionario } = useFuncionarios()

// Inicializar autenticação quando a página carregar
onMounted(async () => {
  await initialize()
})

// Meta tags
useHead({
  title: 'Funcionários - Sistema de Cadastro',
  meta: [
    {
      name: 'description',
      content: 'Lista de funcionários do Sistema de Cadastro'
    }
  ]
})

// Métodos para ações da tabela
const adicionarFuncionario = () => {
  navigateTo('/novocadastro')
}

const deletarFuncionario = async (funcionario: Funcionario) => {
  const confirmacao = confirm(
    `Tem certeza que deseja deletar o funcionário "${funcionario.nome}"?\n\nEsta ação é irreversível e os dados serão apagados definitivamente.\n\nConfirma essa operação?`
  )
  
  if (confirmacao) {
    try {
      await excluirFuncionario(funcionario.id)
      // A lista será atualizada automaticamente pelo composable
    } catch (error: any) {
      alert('Erro ao deletar funcionário: ' + (error.message || 'Erro desconhecido'))
    }
  }
}

const editarFuncionario = (funcionario: Funcionario) => {
  navigateTo(`/novocadastro?edit=${funcionario.id}`)
}

// Redirecionar para login se não estiver autenticado (fallback adicional)
// Aguardar carregamento inicial antes de redirecionar
watch([isAuthenticated, loading], ([authenticated, isLoading]) => {
  if (!isLoading && !authenticated) {
    // Aguardar um pouco para evitar redirecionamento prematuro
    setTimeout(() => {
      if (!isAuthenticated.value && !loading.value) {
        navigateTo('/login')
      }
    }, 100)
  }
}, { immediate: false })
</script>