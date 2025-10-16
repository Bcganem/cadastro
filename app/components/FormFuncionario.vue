<template>
  <div class="bg-white rounded-lg shadow-sm border border-border-200 p-6">
    <!-- Cabeçalho do formulário -->
    <div class="mb-6">
      <h2 class="text-xl font-semibold text-text-800">
        {{ isNovo ? 'Novo Funcionário' : 'Editar Funcionário' }}
      </h2>
      <p class="mt-1 text-sm text-text-600">
        {{ isNovo ? 'Preencha os dados para cadastrar um novo funcionário' : 'Atualize os dados do funcionário' }}
      </p>
    </div>

    <!-- Formulário -->
    <form @submit.prevent="handleSubmit" class="space-y-6">
      <!-- Nome (obrigatório) -->
      <div>
        <label for="nome" class="block text-sm font-medium text-text-700 mb-2">
          Nome <span class="text-red-500">*</span>
        </label>
        <BaseInput
          id="nome"
          v-model="formData.nome"
          type="text"
          placeholder="Digite o nome completo"
          required
          :error="errors.nome"
        />
      </div>

      <!-- Endereço -->
      <div>
        <label for="endereco" class="block text-sm font-medium text-text-700 mb-2">
          Endereço
        </label>
        <BaseInput
          id="endereco"
          v-model="formData.endereco"
          type="text"
          placeholder="Digite o endereço completo"
          :error="errors.endereco"
        />
      </div>

      <!-- Email -->
      <div>
        <label for="email" class="block text-sm font-medium text-text-700 mb-2">
          Email
        </label>
        <BaseInput
          id="email"
          v-model="formData.email"
          type="email"
          placeholder="Digite o email do funcionário"
          :error="errors.email"
        />
      </div>

      <!-- Cargo e Salário na mesma linha -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <!-- Cargo -->
        <div>
          <label for="cargo" class="block text-sm font-medium text-text-700 mb-2">
            Cargo
          </label>
          <BaseDropdown
            v-model="formData.cargo"
            :options="cargoOptions"
            placeholder="Selecione o cargo"
            :error="errors.cargo"
          />
        </div>

        <!-- Salário -->
        <div>
          <label for="salario" class="block text-sm font-medium text-text-700 mb-2">
            Salário
          </label>
          <BaseInput
            id="salario"
            v-model="formData.salario"
            type="number"
            step="0.01"
            min="0"
            placeholder="Digite o salário (ex: 5000.00)"
            :error="errors.salario"
          />
        </div>
      </div>

      <!-- Botões de ação -->
      <div class="flex items-center justify-between pt-6 border-t border-border-200">
        <BaseButton
          type="button"
          variant="secondary"
          @click="handleCancel"
          class="border-gray-300 text-gray-700 hover:bg-gray-50"
        >
          Cancelar
        </BaseButton>

        <BaseButton
          type="submit"
          variant="primary"
          :loading="loading"
          class="bg-orange-500 hover:bg-orange-600 active:bg-orange-700 focus:ring-orange-400"
        >
          <svg v-if="isNovo" class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <svg v-else class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          {{ isNovo ? 'Salvar' : 'Editar' }}
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario, CreateFuncionarioData } from '~/types/funcionario'

// Props
interface Props {
  isNovo?: boolean
  funcionario?: Funcionario | null
}

const props = withDefaults(defineProps<Props>(), {
  isNovo: true,
  funcionario: null
})

// Emits
const emit = defineEmits<{
  submit: [data: CreateFuncionarioData]
  cancel: []
}>()

// Estados reativos
const loading = ref(false)
const errors = ref<Record<string, string>>({})

// Opções de cargo
const cargoOptions = [
  { value: 'Desenvolvedor Full Stack', label: 'Desenvolvedor Full Stack' },
  { value: 'Engenheiro de Software', label: 'Engenheiro de Software' },
  { value: 'Arquiteto de Software', label: 'Arquiteto de Software' },
  { value: 'Analista de Sistemas', label: 'Analista de Sistemas' },
  { value: 'Designer UX/UI', label: 'Designer UX/UI' },
  { value: 'DevOps Engineer', label: 'DevOps Engineer' },
  { value: 'Product Manager', label: 'Product Manager' },
  { value: 'Analista de Qualidade (QA Tester)', label: 'Analista de Qualidade (QA Tester)' },
  { value: 'Gerente de Projetos', label: 'Gerente de Projetos' },
  { value: 'Especialista em Marketing Digital', label: 'Especialista em Marketing Digital' },
  { value: 'Gerente Financeira', label: 'Gerente Financeira' },
  { value: 'Analista de RH', label: 'Analista de RH' }
]

// Dados do formulário
const formData = ref<CreateFuncionarioData>({
  nome: '',
  cargo: '',
  endereco: '',
  email: '',
  salario: undefined
})

// Inicializar dados do formulário
const initializeForm = () => {
  if (!props.isNovo && props.funcionario) {
    // Modo edição - preencher com dados existentes
    formData.value = {
      nome: props.funcionario.nome,
      cargo: props.funcionario.cargo || '',
      endereco: props.funcionario.endereco || '',
      email: props.funcionario.email || '',
      salario: props.funcionario.salario || undefined
    }
  } else {
    // Modo novo - limpar formulário
    formData.value = {
      nome: '',
      cargo: '',
      endereco: '',
      email: '',
      salario: undefined
    }
  }
  
  // Limpar erros
  errors.value = {}
}

// Validação do formulário
const validateForm = (): boolean => {
  errors.value = {}
  let isValid = true

  // Nome é obrigatório
  if (!formData.value.nome.trim()) {
    errors.value.nome = 'Nome é obrigatório'
    isValid = false
  }

  // Validar email se preenchido
  if (formData.value.email && formData.value.email.trim()) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.value.email)) {
      errors.value.email = 'Email deve ter um formato válido'
      isValid = false
    }
  }

  // Validar salário se preenchido
  if (formData.value.salario !== undefined && formData.value.salario < 0) {
    errors.value.salario = 'Salário deve ser um valor positivo'
    isValid = false
  }

  return isValid
}

// Composable
const { criarFuncionario } = useFuncionarios()

// Funções de notificação
const showToast = (message: string, type: 'success' | 'error') => {
  if (process.client && typeof document !== 'undefined') {
    const toast = document.createElement('div')
    const isSuccess = type === 'success'
    
    toast.className = `
      fixed top-4 right-4 z-50 flex items-center p-4 rounded-lg shadow-lg text-white transform transition-all duration-300 ease-in-out
      ${isSuccess ? 'bg-green-500 border-l-4 border-green-600' : 'bg-red-500 border-l-4 border-red-600'}
    `.trim()
    
    toast.innerHTML = `
      <span class="mr-3 text-lg font-bold">${isSuccess ? '✓' : '✕'}</span>
      <span class="flex-1">${message}</span>
    `
    
    document.body.appendChild(toast)
    
    setTimeout(() => {
      if (toast.parentElement) {
        toast.style.transform = 'translateX(100%)'
        toast.style.opacity = '0'
        setTimeout(() => toast.remove(), 300)
      }
    }, 4000)
  }
}

// Manipular envio do formulário
const handleSubmit = async () => {
  if (!validateForm()) {
    return
  }

  try {
    loading.value = true
    
    // Preparar dados para envio (remover campos vazios)
    const dataToSubmit: CreateFuncionarioData = {
      nome: formData.value.nome.trim(),
      cargo: formData.value.cargo?.trim() || undefined,
      endereco: formData.value.endereco?.trim() || undefined,
      email: formData.value.email?.trim() || undefined,
      salario: formData.value.salario || undefined
    }

    if (props.isNovo) {
      // Modo novo - salvar no Supabase
      try {
        await criarFuncionario(dataToSubmit)
        
        // Mostrar toast de sucesso
        showToast('Funcionário cadastrado com sucesso!', 'success')
        
        // Resetar formulário para novos dados
        resetForm()
        
      } catch (error: any) {
        // Mostrar toast de erro
        showToast(error.message || 'Erro ao cadastrar funcionário', 'error')
        throw error
      }
    } else {
      // Modo edição - mostrar confirmação
      const confirmacao = confirm('Confirma essa atualização?')
      if (confirmacao) {
        // Emitir evento para o componente pai
        emit('submit', dataToSubmit)
      } else {
        loading.value = false
        return
      }
    }
    
  } catch (error) {
    console.error('Erro ao processar formulário:', error)
  } finally {
    loading.value = false
  }
}

// Função para resetar o formulário
const resetForm = () => {
  formData.value = {
    nome: '',
    cargo: '',
    endereco: '',
    email: '',
    salario: undefined
  }
  errors.value = {}
}

// Manipular cancelamento
const handleCancel = () => {
  emit('cancel')
}

// Assistir mudanças nas props para reinicializar o formulário
watch([() => props.isNovo, () => props.funcionario], initializeForm, { 
  immediate: true,
  deep: true 
})

// Inicializar formulário quando componente for montado
onMounted(initializeForm)
</script>