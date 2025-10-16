import type { Funcionario, CreateFuncionarioData, UpdateFuncionarioData } from '~/types/funcionario'

export const useFuncionarios = () => {
  const { $supabase } = useNuxtApp()
  
  // Estados reativos
  const funcionarios = ref<Funcionario[]>([])
  const funcionario = ref<Funcionario | null>(null)
  const loading = ref(false)
  const error = ref<string | null>(null)

  // Função para buscar todos os funcionários
  const buscarFuncionarios = async () => {
    try {
      loading.value = true
      error.value = null
      
      const { data, error: supabaseError } = await $supabase
        .from('funcionarios')
        .select('*')
        .order('nome', { ascending: true })
      
      if (supabaseError) {
        throw supabaseError
      }
      
      funcionarios.value = data || []
      return data
      
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar funcionários'
      console.error('Erro ao buscar funcionários:', err)
      funcionarios.value = []
      throw err
    } finally {
      loading.value = false
    }
  }

  // Função para buscar um funcionário por ID
  const buscarFuncionarioPorId = async (id: number) => {
    try {
      loading.value = true
      error.value = null
      
      const { data, error: supabaseError } = await $supabase
        .from('funcionarios')
        .select('*')
        .eq('id', id)
        .single()
      
      if (supabaseError) {
        throw supabaseError
      }
      
      funcionario.value = data
      return data
      
    } catch (err: any) {
      error.value = err.message || 'Erro ao buscar funcionário'
      console.error('Erro ao buscar funcionário:', err)
      funcionario.value = null
      throw err
    } finally {
      loading.value = false
    }
  }

  // Função para criar um novo funcionário
  const criarFuncionario = async (data: CreateFuncionarioData) => {
    try {
      loading.value = true
      error.value = null
      
      const { data: novoFuncionario, error: supabaseError } = await $supabase
        .from('funcionarios')
        .insert(data)
        .select()
        .single()
      
      if (supabaseError) {
        throw supabaseError
      }
      
      // Adicionar o novo funcionário à lista local (se existir)
      if (funcionarios.value.length > 0) {
        funcionarios.value.push(novoFuncionario)
        funcionarios.value.sort((a, b) => a.nome.localeCompare(b.nome))
      }
      
      return novoFuncionario
      
    } catch (err: any) {
      error.value = err.message || 'Erro ao criar funcionário'
      console.error('Erro ao criar funcionário:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Função para atualizar um funcionário
  const atualizarFuncionario = async (data: UpdateFuncionarioData) => {
    try {
      loading.value = true
      error.value = null
      
      const { id, ...updateData } = data
      
      // Filtrar campos undefined
      const cleanUpdateData = Object.fromEntries(
        Object.entries(updateData).filter(([_, value]) => value !== undefined)
      )
      
      const { data: funcionarioAtualizado, error: supabaseError } = await $supabase
        .from('funcionarios')
        .update(cleanUpdateData)
        .eq('id', id)
        .select()
        .single()
        
      if (supabaseError) {
        throw supabaseError
      }
      
      // Atualizar na lista local (se existir)
      const index = funcionarios.value.findIndex(f => f.id === id)
      if (index !== -1) {
        funcionarios.value[index] = funcionarioAtualizado
        funcionarios.value.sort((a, b) => a.nome.localeCompare(b.nome))
      }
      
      // Atualizar funcionário individual
      if (funcionario.value?.id === id) {
        funcionario.value = funcionarioAtualizado
      }
      
      return funcionarioAtualizado
      
    } catch (err: any) {
      error.value = err.message || 'Erro ao atualizar funcionário'
      console.error('Erro ao atualizar funcionário:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Função para excluir um funcionário
  const excluirFuncionario = async (id: number) => {
    try {
      loading.value = true
      error.value = null
      
      const { error: supabaseError } = await $supabase
        .from('funcionarios')
        .delete()
        .eq('id', id)
      
      if (supabaseError) {
        throw supabaseError
      }
      
      // Remover da lista local
      funcionarios.value = funcionarios.value.filter(f => f.id !== id)
      
      // Limpar funcionário individual se for o mesmo
      if (funcionario.value?.id === id) {
        funcionario.value = null
      }
      
    } catch (err: any) {
      error.value = err.message || 'Erro ao excluir funcionário'
      console.error('Erro ao excluir funcionário:', err)
      throw err
    } finally {
      loading.value = false
    }
  }

  // Limpar estados
  const limparEstados = () => {
    funcionarios.value = []
    funcionario.value = null
    error.value = null
    loading.value = false
  }

  return {
    // Estados
    funcionarios: readonly(funcionarios),
    funcionario: readonly(funcionario),
    loading: readonly(loading),
    error: readonly(error),
    
    // Métodos
    buscarFuncionarios,
    buscarFuncionarioPorId,
    criarFuncionario,
    atualizarFuncionario,
    excluirFuncionario,
    limparEstados
  }
}