import { createClient } from '@supabase/supabase-js'

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig()
  
  const supabaseUrl = config.public.supabaseUrl as string
  const supabaseKey = config.public.supabaseKey as string
  
  // Verificar se as variáveis existem
  if (!supabaseUrl || !supabaseKey) {
    throw new Error('Variáveis SUPABASE_URL e SUPABASE_KEY são obrigatórias')
  }
  
  // Criar cliente do Supabase
  const supabase = createClient(supabaseUrl, supabaseKey)

  // Disponibilizar globalmente
  return {
    provide: {
      supabase
    }
  }
})