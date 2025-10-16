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
    limparEstados
  }
}