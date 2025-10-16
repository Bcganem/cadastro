import type { User, Session, AuthError } from '@supabase/supabase-js'

export const useAuth = () => {
  const { $supabase } = useNuxtApp()
  
  // Estados reativos
  const user = ref<User | null>(null)
  const session = ref<Session | null>(null)
  const loading = ref(false)
  const isLoggingOut = ref(false)
  const initialized = ref(false)

  // Estado de autenticação
  const isAuthenticated = computed(() => !!user.value && !!session.value)

  // Função de inicialização
  const initialize = async () => {
    if (initialized.value || !process.client) return
    
    try {
      // Verificar se há sessão ativa
      const { data: { session: currentSession } } = await $supabase.auth.getSession()
      
      if (currentSession) {
        session.value = currentSession
        user.value = currentSession.user
      }
      
      // Escutar mudanças na autenticação
      $supabase.auth.onAuthStateChange((event, newSession) => {
        session.value = newSession
        user.value = newSession?.user || null
        
        if (event === 'SIGNED_OUT') {
          isLoggingOut.value = false
        }
      })
      
      initialized.value = true
    } catch (error) {
      console.error('Erro ao inicializar autenticação:', error)
    }
  }

  // Função de login
  const login = async (email: string, password: string) => {
    try {
      await initialize()
      loading.value = true
      
      const { data, error } = await $supabase.auth.signInWithPassword({
        email,
        password
      })

      if (error) {
        throw error
      }

      // Estado será atualizado pelo onAuthStateChange
      return data
    } catch (error) {
      console.error('Erro no login:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // Função de registro
  const register = async (email: string, password: string, name: string) => {
    try {
      await initialize()
      loading.value = true
      
      const { data, error } = await $supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            name: name,
            full_name: name
          }
        }
      })

      if (error) {
        throw error
      }

      return data
    } catch (error) {
      console.error('Erro no registro:', error)
      throw error
    } finally {
      loading.value = false
    }
  }

  // Função de logout
  const logout = async () => {
    try {
      isLoggingOut.value = true
      loading.value = true
      
      const { error } = await $supabase.auth.signOut()
      
      if (error) {
        throw error
      }

      // Limpar estado local
      user.value = null
      session.value = null
      
      // Redirecionar para login
      await navigateTo('/login')
      
    } catch (error) {
      console.error('Erro no logout:', error)
      throw error
    } finally {
      loading.value = false
      isLoggingOut.value = false
    }
  }

  // Obter sessão atual
  const getSession = async () => {
    try {
      const { data: { session: currentSession } } = await $supabase.auth.getSession()
      
      if (currentSession) {
        session.value = currentSession
        user.value = currentSession.user
      }
      
      return currentSession
    } catch (error) {
      console.error('Erro ao obter sessão:', error)
      return null
    }
  }

  // Obter usuário atual
  const getCurrentUser = async () => {
    try {
      const { data: { user: currentUser } } = await $supabase.auth.getUser()
      
      if (currentUser) {
        user.value = currentUser
      }
      
      return currentUser
    } catch (error) {
      console.error('Erro ao obter usuário atual:', error)
      return null
    }
  }

  // Verificar se usuário está logado (middleware)
  const requireAuth = () => {
    if (!isAuthenticated.value && !loading.value) {
      throw createError({
        statusCode: 401,
        statusMessage: 'Usuário não autenticado'
      })
    }
  }

  // Auto-inicializar quando o composable for criado
  if (process.client) {
    initialize()
  }

  return {
    // Estados
    user: readonly(user),
    session: readonly(session),
    loading: readonly(loading),
    isLoggingOut: readonly(isLoggingOut),
    isAuthenticated,
    
    // Métodos
    login,
    register,
    logout,
    getSession,
    getCurrentUser,
    initialize,
    requireAuth
  }
}