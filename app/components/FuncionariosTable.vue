<template>
  <div class="bg-white rounded-lg shadow-sm border border-border-200 overflow-hidden">
    <!-- Cabeçalho da tabela -->
    <div class="px-6 py-4 bg-surface-50 border-b border-border-200">
      <div class="flex items-center justify-between">
        <h3 class="text-lg font-semibold text-text-800">
          Lista de Funcionários
        </h3>
        <div class="text-sm text-text-600">
          {{ funcionarios.length }} {{ funcionarios.length === 1 ? 'funcionário' : 'funcionários' }}
        </div>
      </div>
    </div>

    <!-- Estado de carregamento -->
    <div v-if="loading" class="px-6 py-8 text-center">
      <div class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-orange-100 mb-4">
        <svg class="w-5 h-5 text-orange-600 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
          <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      </div>
      <p class="text-text-600">Carregando funcionários...</p>
    </div>

    <!-- Estado de erro -->
    <div v-else-if="error" class="px-6 py-8 text-center">
      <div class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-red-100 mb-4">
        <svg class="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <p class="text-red-600 mb-4">{{ error }}</p>
      <BaseButton 
        variant="secondary" 
        size="sm"
        @click="buscarDados"
        class="border-orange-500 text-orange-500 hover:bg-orange-50"
      >
        Tentar novamente
      </BaseButton>
    </div>

    <!-- Estado vazio -->
    <div v-else-if="funcionarios.length === 0" class="px-6 py-8 text-center">
      <div class="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 mb-4">
        <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      </div>
      <h4 class="text-text-800 font-medium mb-2">Nenhum funcionário encontrado</h4>
      <p class="text-text-600 mb-4">Não há funcionários cadastrados no sistema.</p>
    </div>

    <!-- Tabela de dados -->
    <div v-else class="overflow-x-auto">
      <table class="w-full">
        <thead class="bg-surface-50 border-b border-border-200">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-text-600 uppercase tracking-wider">
              Nome
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-text-600 uppercase tracking-wider">
              Cargo
            </th>
            <th class="px-6 py-3 text-left text-xs font-medium text-text-600 uppercase tracking-wider">
              Email
            </th>
            <th class="px-6 py-3 text-right text-xs font-medium text-text-600 uppercase tracking-wider">
              Ações
            </th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-border-200">
          <tr 
            v-for="funcionario in funcionarios" 
            :key="funcionario.id"
            class="hover:bg-surface-50 transition-colors duration-200"
          >
            <td class="px-6 py-4 whitespace-nowrap">
              <div class="flex items-center">
                <div class="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center mr-3">
                  <span class="text-white font-bold text-sm">
                    {{ funcionario.nome.charAt(0).toUpperCase() }}
                  </span>
                </div>
                <div class="text-sm font-medium text-text-800">
                  {{ funcionario.nome }}
                </div>
              </div>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span v-if="funcionario.cargo" class="text-sm text-text-600">
                {{ funcionario.cargo }}
              </span>
              <span v-else class="text-sm text-text-400 italic">
                Não informado
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span v-if="funcionario.email" class="text-sm text-text-600">
                {{ funcionario.email }}
              </span>
              <span v-else class="text-sm text-text-400 italic">
                Não informado
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
              <div class="flex items-center justify-end space-x-2">
                <BaseButton
                  variant="ghost"
                  size="sm"
                  @click="visualizarFuncionario(funcionario)"
                  title="Visualizar funcionário"
                  class="text-orange-600 hover:text-orange-700 hover:bg-orange-50"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </BaseButton>
                <BaseButton
                  variant="ghost"
                  size="sm"
                  @click="editarFuncionario(funcionario)"
                  title="Editar funcionário"
                  class="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                >
                  <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                  </svg>
                </BaseButton>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Funcionario } from '~/types/funcionario'

// Props
interface Props {
  autoLoad?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  autoLoad: true
})

// Emits
const emit = defineEmits<{
  visualizar: [funcionario: Funcionario]
  editar: [funcionario: Funcionario]
}>()

// Composable de funcionários
const { funcionarios, loading, error, buscarFuncionarios } = useFuncionarios()

// Métodos
const buscarDados = async () => {
  try {
    await buscarFuncionarios()
  } catch (err) {
    console.error('Erro ao buscar funcionários:', err)
  }
}

const visualizarFuncionario = (funcionario: Funcionario) => {
  emit('visualizar', funcionario)
}

const editarFuncionario = (funcionario: Funcionario) => {
  emit('editar', funcionario)
}

// Carregar dados automaticamente quando componente for montado
onMounted(async () => {
  if (props.autoLoad) {
    await buscarDados()
  }
})
</script>