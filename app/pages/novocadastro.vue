<template>
  <div class="py-8">
    <!-- Header da página -->
    <div class="mb-8">
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-3xl font-bold text-text-primary">
            {{ isEditMode ? 'Editar Funcionário' : 'Novo Funcionário' }}
          </h1>
          <p class="mt-1 text-text-secondary">
            {{ isEditMode ? 'Atualize os dados do funcionário' : 'Cadastre um novo funcionário no sistema' }}
          </p>
        </div>
        <BaseButton
          variant="secondary"
          @click="voltarParaLista"
          class="border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          <svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Voltar
        </BaseButton>
      </div>
    </div>

    <!-- Indicador de carregamento -->
    <div v-if="loading && isEditMode" class="flex items-center justify-center py-8">
      <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
      <span class="ml-2 text-text-600">Carregando dados do funcionário...</span>
    </div>

    <!-- Formulário de cadastro -->
    <FormFuncionario
      v-else
      :is-novo="!isEditMode"
      :funcionario="funcionarioData"
      @submit="handleSubmit"
      @cancel="handleCancel"
    />

    <!-- Estados de feedback -->
    <div v-if="showSuccess" class="mt-6">
      <div class="bg-green-50 border border-green-200 rounded-lg p-4">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <p class="text-green-800 font-medium">
            {{ successMessage }}
          </p>
        </div>
      </div>
    </div>

    <div v-if="showError" class="mt-6">
      <div class="bg-red-50 border border-red-200 rounded-lg p-4">
        <div class="flex items-center">
          <svg class="w-5 h-5 text-red-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p class="text-red-800 font-medium">
              Erro ao cadastrar funcionário
            </p>
            <p class="text-red-700 text-sm mt-1">
              {{ errorMessage }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CreateFuncionarioData, UpdateFuncionarioData } from '~/types/funcionario'
import type { Funcionario } from '~/types/funcionario'

// Composables
const { criarFuncionario, buscarFuncionarioPorId, atualizarFuncionario } = useFuncionarios()
const route = useRoute()

// Detectar modo de edição
const editId = computed(() => route.query.edit ? Number(route.query.edit) : null)
const isEditMode = computed(() => !!editId.value)

// Estados reativos
const showSuccess = ref(false)
const showError = ref(false)
const errorMessage = ref('')
const successMessage = ref('')
const funcionarioData = ref<Funcionario | null>(null)
const showConfirmDialog = ref(false)
const pendingUpdateData = ref<CreateFuncionarioData | null>(null)
const loading = ref(false)

// Função para carregar dados do funcionário
const carregarDadosFuncionario = async () => {
  if (!editId.value) {
    funcionarioData.value = null
    return
  }

  try {
    loading.value = true
    const funcionario = await buscarFuncionarioPorId(editId.value)
    funcionarioData.value = funcionario
  } catch (error: any) {
    showError.value = true
    errorMessage.value = error.message || 'Erro ao carregar dados do funcionário'
    console.error('Erro ao carregar funcionário:', error)
  } finally {
    loading.value = false
  }
}

// Watcher para carregar dados quando a rota mudar
watch(() => route.query.edit, () => {
  carregarDadosFuncionario()
}, { immediate: true })

// Carregar dados quando a página for montada
onMounted(() => {
  carregarDadosFuncionario()
})

// Meta tags
useHead({
  title: 'Novo Funcionário - Sistema de Cadastro',
  meta: [
    {
      name: 'description',
      content: 'Cadastrar novo funcionário no sistema'
    }
  ]
})

// Métodos
const handleSubmit = async (data: CreateFuncionarioData) => {
  try {
    showSuccess.value = false
    showError.value = false
    
    if (isEditMode.value && editId.value) {
      // Atualizar funcionário existente  
      const updatePayload = { id: editId.value, ...data }
      await atualizarFuncionario(updatePayload)
      successMessage.value = 'Funcionário atualizado com sucesso!'
    } else {
      // Criar novo funcionário
      await criarFuncionario(data)
      successMessage.value = 'Funcionário cadastrado com sucesso!'
    }
    
    // Mostrar mensagem de sucesso
    showSuccess.value = true
    
    // Redirecionar para lista após 2 segundos
    setTimeout(async () => {
      await navigateTo('/')
    }, 2000)
    
  } catch (error: any) {
    showError.value = true
    errorMessage.value = error.message || `Erro desconhecido ao ${isEditMode.value ? 'atualizar' : 'cadastrar'} funcionário`
    
    console.error(`Erro ao ${isEditMode.value ? 'atualizar' : 'cadastrar'} funcionário:`, error)
  }
}

const handleCancel = () => {
  voltarParaLista()
}

const voltarParaLista = () => {
  navigateTo('/')
}
</script>