<template>
  <div class="w-full max-w-md mx-auto">
    <!-- Card do formulário -->
    <div class="bg-white rounded-2xl shadow-2xl border border-border-300 p-8 backdrop-blur-sm relative overflow-hidden" style="box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1);">
      <!-- Efeito de fundo sutil -->
      <div class="absolute inset-0 bg-gradient-to-br from-surface-25 via-white to-orange-25 opacity-30 rounded-2xl"></div>
      
      <!-- Conteúdo do card -->
      <div class="relative z-10">
        <!-- Logo/Título -->
      <div class="text-center mb-8">
        <div class="w-16 h-16 bg-orange-500 rounded-xl flex items-center justify-center mx-auto mb-4">
          <span class="text-white font-bold text-2xl">SC</span>
        </div>
        <h1 class="text-2xl font-bold text-gradient-orange">Sistema de Cadastro</h1>
      </div>

      <!-- Abas -->
      <div class="flex bg-surface-100 rounded-lg p-1 mb-8">
        <button
          :class="tabButtonClasses('login')"
          @click="activeTab = 'login'"
        >
          Entrar
        </button>
        <button
          :class="tabButtonClasses('register')"
          @click="activeTab = 'register'"
        >
          Criar Conta
        </button>
      </div>

      <!-- Formulário de Login -->
      <div v-if="activeTab === 'login'" class="space-y-6">
        <!-- Mensagem de erro geral -->
        <div v-if="errorMessage" class="p-4 bg-error-50 border border-error-200 rounded-lg">
          <div class="flex items-start">
            <svg class="w-5 h-5 text-error-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <p class="text-error-700 text-sm">{{ errorMessage }}</p>
          </div>
        </div>
        
        <!-- Mensagem de sucesso -->
        <div v-if="successMessage" class="p-4 bg-success-50 border border-success-200 rounded-lg">
          <div class="flex items-start">
            <svg class="w-5 h-5 text-success-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <p class="text-success-700 text-sm">{{ successMessage }}</p>
          </div>
        </div>

        <!-- Campo E-mail -->
        <BaseInput
          v-model="loginForm.email"
          type="email"
          label="E-mail"
          placeholder="Digite seu e-mail (ex: usuario@email.com)"
          required
          :disabled="isLoading"
          :error-message="emailError"
          @input="clearEmailError"
          @focus="clearEmailError"
        />

        <!-- Campo Senha -->
        <BaseInput
          v-model="loginForm.password"
          :type="showLoginPassword ? 'text' : 'password'"
          label="Senha"
          placeholder="Digite sua senha"
          help-text="Mínimo 6 caracteres"
          required
          :disabled="isLoading"
          :error-message="passwordError"
          @input="clearPasswordError"
          @focus="clearPasswordError"
        >
          <template #suffixIcon>
            <button
              type="button"
              class="pointer-events-auto text-text-secondary hover:text-orange-500 transition-colors duration-200 p-1 rounded focus:outline-none focus:ring-2 focus:ring-orange-300"
              :disabled="isLoading"
              :title="showLoginPassword ? 'Ocultar senha' : 'Mostrar senha'"
              :aria-label="showLoginPassword ? 'Ocultar senha' : 'Mostrar senha'"
              @click="showLoginPassword = !showLoginPassword"
            >
              <!-- Ícone olho aberto -->
              <svg
                v-if="!showLoginPassword"
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <!-- Ícone olho fechado -->
              <svg
                v-else
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                />
              </svg>
            </button>
          </template>
        </BaseInput>

        <BaseButton
          variant="primary"
          size="lg"
          full-width
          class="mt-8"
          :loading="isLoading"
          :disabled="isLoading"
          @click="handleLogin"
        >
          {{ isLoading ? 'Entrando...' : 'Entrar' }}
        </BaseButton>
      </div>

      <!-- Formulário de Registro -->
      <div v-if="activeTab === 'register'" class="space-y-6">
        <!-- Mensagem de erro geral -->
        <div v-if="registerErrorMessage" class="p-4 bg-error-50 border border-error-200 rounded-lg">
          <div class="flex items-start">
            <svg class="w-5 h-5 text-error-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
            </svg>
            <p class="text-error-700 text-sm">{{ registerErrorMessage }}</p>
          </div>
        </div>

        <!-- Mensagem de sucesso -->
        <div v-if="registerSuccessMessage" class="p-4 bg-success-50 border border-success-200 rounded-lg">
          <div class="flex items-start">
            <svg class="w-5 h-5 text-success-500 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
            </svg>
            <p class="text-success-700 text-sm">{{ registerSuccessMessage }}</p>
          </div>
        </div>

        <!-- Campo Nome -->
        <BaseInput
          v-model="registerForm.name"
          type="text"
          label="Nome Completo"
          placeholder="Digite seu nome completo"
          required
          :disabled="isRegisterLoading"
          :error-message="registerNameError"
          @input="clearRegisterNameError"
          @focus="clearRegisterNameError"
        />

        <!-- Campo E-mail -->
        <BaseInput
          v-model="registerForm.email"
          type="email"
          label="E-mail"
          placeholder="Digite seu e-mail (ex: usuario@email.com)"
          required
          :disabled="isRegisterLoading"
          :error-message="registerEmailError"
          @input="clearRegisterEmailError"
          @focus="clearRegisterEmailError"
        />

        <!-- Campo Senha -->
        <BaseInput
          v-model="registerForm.password"
          :type="showRegisterPassword ? 'text' : 'password'"
          label="Senha"
          placeholder="Digite sua senha"
          help-text="Mínimo 8 caracteres, com maiúscula, minúscula, número e caractere especial"
          required
          :disabled="isRegisterLoading"
          :error-message="registerPasswordError"
          @input="clearRegisterPasswordError"
          @focus="clearRegisterPasswordError"
        >
          <template #suffixIcon>
            <button
              type="button"
              class="pointer-events-auto text-text-secondary hover:text-orange-500 transition-colors duration-200 p-1 rounded focus:outline-none focus:ring-2 focus:ring-orange-300"
              :disabled="isLoading"
              :title="showRegisterPassword ? 'Ocultar senha' : 'Mostrar senha'"
              :aria-label="showRegisterPassword ? 'Ocultar senha' : 'Mostrar senha'"
              @click="showRegisterPassword = !showRegisterPassword"
            >
              <!-- Ícone olho aberto -->
              <svg
                v-if="!showRegisterPassword"
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <!-- Ícone olho fechado -->
              <svg
                v-else
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                />
              </svg>
            </button>
          </template>
        </BaseInput>

        <!-- Campo Confirmar Senha -->
        <BaseInput
          v-model="registerForm.confirmPassword"
          :type="showRegisterConfirmPassword ? 'text' : 'password'"
          label="Confirmar Senha"
          placeholder="Confirme sua senha"
          help-text="Digite a mesma senha novamente"
          required
          :disabled="isRegisterLoading"
          :error-message="confirmPasswordError"
          @input="clearConfirmPasswordError"
          @focus="clearConfirmPasswordError"
        >
          <template #suffixIcon>
            <button
              type="button"
              class="pointer-events-auto text-text-secondary hover:text-orange-500 transition-colors duration-200 p-1 rounded focus:outline-none focus:ring-2 focus:ring-orange-300"
              :disabled="isRegisterLoading"
              :title="showRegisterConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'"
              :aria-label="showRegisterConfirmPassword ? 'Ocultar senha' : 'Mostrar senha'"
              @click="showRegisterConfirmPassword = !showRegisterConfirmPassword"
            >
              <!-- Ícone olho aberto -->
              <svg
                v-if="!showRegisterConfirmPassword"
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                />
              </svg>
              <!-- Ícone olho fechado -->
              <svg
                v-else
                class="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.878 9.878L3 3m6.878 6.878L21 21"
                />
              </svg>
            </button>
          </template>
        </BaseInput>

        <!-- Indicador de força da senha -->
        <div v-if="registerForm.password && !registerPasswordError" class="space-y-2">
          <div class="text-sm text-text-secondary">Força da senha:</div>
          <div class="flex space-x-1">
            <div 
              v-for="i in 4" 
              :key="i" 
              class="flex-1 h-2 rounded-full transition-colors duration-200"
              :class="getPasswordStrengthClass(i)"
            ></div>
          </div>
          <div class="text-xs" :class="getPasswordStrengthTextClass()">
            {{ getPasswordStrengthText() }}
          </div>
        </div>

        <!-- Botão de Registro -->
        <BaseButton
          variant="primary"
          size="lg"
          full-width
          class="mt-8"
          :loading="isRegisterLoading"
          :disabled="isRegisterLoading"
          @click="handleRegister"
        >
          {{ isRegisterLoading ? 'Criando conta...' : 'Criar Conta' }}
        </BaseButton>
      </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

// Composable de autenticação
const { login, register, loading } = useAuth()

// Estados das abas
const activeTab = ref<'login' | 'register'>('login')

// Estados de visibilidade das senhas
const showLoginPassword = ref(false)
const showRegisterPassword = ref(false)
const showRegisterConfirmPassword = ref(false)

// Estados de loading e erro para login
const isLoading = ref(false)
const errorMessage = ref('')
const successMessage = ref('')

// Estados de loading e erro para registro
const isRegisterLoading = ref(false)
const registerErrorMessage = ref('')
const registerSuccessMessage = ref('')

// Estados de validação específicos para login
const emailError = ref('')
const passwordError = ref('')

// Estados de validação específicos para registro
const registerNameError = ref('')
const registerEmailError = ref('')
const registerPasswordError = ref('')
const confirmPasswordError = ref('')

// Formulários
const loginForm = ref({
  email: '',
  password: ''
})

const registerForm = ref({
  name: '',
  email: '',
  password: '',
  confirmPassword: ''
})

// Funções de validação
const validateEmail = (email: string): boolean => {
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
  return emailRegex.test(email)
}

const validatePassword = (password: string): { isValid: boolean; errors: string[] } => {
  const errors: string[] = []
  
  if (password.length < 8) {
    errors.push('deve ter pelo menos 8 caracteres')
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('deve conter pelo menos uma letra maiúscula')
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('deve conter pelo menos uma letra minúscula')
  }
  
  if (!/\d/.test(password)) {
    errors.push('deve conter pelo menos um número')
  }
  
  if (!/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
    errors.push('deve conter pelo menos um caractere especial')
  }
  
  return {
    isValid: errors.length === 0,
    errors
  }
}

// Validação do formulário de login
const validateLoginForm = (): boolean => {
  let isValid = true
  
  // Limpar erros anteriores
  emailError.value = ''
  passwordError.value = ''
  errorMessage.value = ''
  
  // Validar email
  if (!loginForm.value.email) {
    emailError.value = 'E-mail é obrigatório'
    isValid = false
  } else if (!validateEmail(loginForm.value.email)) {
    emailError.value = 'Digite um e-mail válido'
    isValid = false
  }
  
  // Validar senha
  if (!loginForm.value.password) {
    passwordError.value = 'Senha é obrigatória'
    isValid = false
  } else if (loginForm.value.password.length < 6) {
    passwordError.value = 'Senha deve ter pelo menos 6 caracteres'
    isValid = false
  }
  
  return isValid
}

// Função de login
const handleLogin = async () => {
  // Validar formulário antes de tentar fazer login
  if (!validateLoginForm()) {
    return
  }

  try {
    isLoading.value = true
    errorMessage.value = ''
    successMessage.value = ''

    const { data, error } = await login(loginForm.value.email, loginForm.value.password)

    if (error) {
      // Mensagens de erro específicas do Supabase
      switch (error.message) {
        case 'Invalid login credentials':
        case 'invalid_credentials':
          errorMessage.value = 'E-mail ou senha incorretos. Verifique suas credenciais e tente novamente.'
          break
        case 'Email not confirmed':
        case 'email_not_confirmed':
          errorMessage.value = 'Por favor, confirme seu e-mail antes de fazer login. Verifique sua caixa de entrada.'
          break
        case 'Too many requests':
        case 'too_many_requests':
          errorMessage.value = 'Muitas tentativas de login. Aguarde alguns minutos antes de tentar novamente.'
          break
        case 'User not found':
        case 'user_not_found':
          errorMessage.value = 'Usuário não encontrado. Verifique o e-mail digitado ou crie uma nova conta.'
          break
        case 'Signup not allowed for this instance':
          errorMessage.value = 'Cadastro não permitido. Entre em contato com o administrador.'
          break
        case 'Invalid email':
          emailError.value = 'E-mail inválido'
          break
        case 'Password is too weak':
          passwordError.value = 'Senha muito fraca'
          break
        default:
          errorMessage.value = `Erro ao fazer login: ${error.message}`
      }
      return
    }

    if (data?.user) {
      successMessage.value = 'Login realizado com sucesso! Redirecionando...'
      
      // Limpar formulário após sucesso
      loginForm.value.email = ''
      loginForm.value.password = ''
      
      // O redirecionamento será feito automaticamente pelo useAuth
    }

  } catch (error) {
    console.error('Erro no login:', error)
    errorMessage.value = 'Erro interno do sistema. Tente novamente em alguns instantes.'
  } finally {
    isLoading.value = false
  }
}

// Funções para limpar erros quando o usuário começar a digitar - Login
const clearEmailError = () => {
  if (emailError.value) {
    emailError.value = ''
  }
}

const clearPasswordError = () => {
  if (passwordError.value) {
    passwordError.value = ''
  }
}

// Funções para limpar erros quando o usuário começar a digitar - Registro
const clearRegisterNameError = () => {
  if (registerNameError.value) {
    registerNameError.value = ''
  }
}

const clearRegisterEmailError = () => {
  if (registerEmailError.value) {
    registerEmailError.value = ''
  }
}

const clearRegisterPasswordError = () => {
  if (registerPasswordError.value) {
    registerPasswordError.value = ''
  }
}

const clearConfirmPasswordError = () => {
  if (confirmPasswordError.value) {
    confirmPasswordError.value = ''
  }
}

// Função para calcular a força da senha
const calculatePasswordStrength = (password: string): number => {
  let strength = 0
  
  if (password.length >= 8) strength++
  if (/[A-Z]/.test(password)) strength++
  if (/[a-z]/.test(password)) strength++
  if (/\d/.test(password)) strength++
  if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) strength++
  
  return strength
}

// Funções para o indicador de força da senha
const getPasswordStrengthClass = (index: number): string => {
  const strength = calculatePasswordStrength(registerForm.value.password)
  
  if (index <= strength) {
    switch (strength) {
      case 1:
      case 2:
        return 'bg-error-500'
      case 3:
        return 'bg-warning-500'
      case 4:
      case 5:
        return 'bg-success-500'
      default:
        return 'bg-surface-300'
    }
  }
  
  return 'bg-surface-300'
}

const getPasswordStrengthTextClass = (): string => {
  const strength = calculatePasswordStrength(registerForm.value.password)
  
  switch (strength) {
    case 1:
    case 2:
      return 'text-error-600'
    case 3:
      return 'text-warning-600'
    case 4:
    case 5:
      return 'text-success-600'
    default:
      return 'text-text-secondary'
  }
}

const getPasswordStrengthText = (): string => {
  const strength = calculatePasswordStrength(registerForm.value.password)
  
  switch (strength) {
    case 0:
      return 'Digite uma senha'
    case 1:
    case 2:
      return 'Senha fraca'
    case 3:
      return 'Senha média'
    case 4:
      return 'Senha forte'
    case 5:
      return 'Senha muito forte'
    default:
      return ''
  }
}

// Validação do formulário de registro
const validateRegisterForm = (): boolean => {
  let isValid = true
  
  // Limpar erros anteriores
  registerNameError.value = ''
  registerEmailError.value = ''
  registerPasswordError.value = ''
  confirmPasswordError.value = ''
  registerErrorMessage.value = ''
  
  // Validar nome
  if (!registerForm.value.name.trim()) {
    registerNameError.value = 'Nome é obrigatório'
    isValid = false
  } else if (registerForm.value.name.trim().length < 2) {
    registerNameError.value = 'Nome deve ter pelo menos 2 caracteres'
    isValid = false
  }
  
  // Validar email
  if (!registerForm.value.email) {
    registerEmailError.value = 'E-mail é obrigatório'
    isValid = false
  } else if (!validateEmail(registerForm.value.email)) {
    registerEmailError.value = 'Digite um e-mail válido'
    isValid = false
  }
  
  // Validar senha
  if (!registerForm.value.password) {
    registerPasswordError.value = 'Senha é obrigatória'
    isValid = false
  } else {
    const passwordValidation = validatePassword(registerForm.value.password)
    if (!passwordValidation.isValid) {
      registerPasswordError.value = `A senha ${passwordValidation.errors[0]}`
      isValid = false
    }
  }
  
  // Validar confirmação de senha
  if (!registerForm.value.confirmPassword) {
    confirmPasswordError.value = 'Confirmação de senha é obrigatória'
    isValid = false
  } else if (registerForm.value.password !== registerForm.value.confirmPassword) {
    confirmPasswordError.value = 'As senhas não coincidem'
    isValid = false
  }
  
  return isValid
}

// Função de registro
const handleRegister = async () => {
  // Validar formulário antes de tentar fazer registro
  if (!validateRegisterForm()) {
    return
  }

  try {
    isRegisterLoading.value = true
    registerErrorMessage.value = ''
    registerSuccessMessage.value = ''

    const { data, error } = await register(
      registerForm.value.email, 
      registerForm.value.password,
      registerForm.value.name.trim()
    )

    if (error) {
      // Mensagens de erro específicas do Supabase
      switch (error.message) {
        case 'User already registered':
        case 'user_already_exists':
          registerErrorMessage.value = 'Este e-mail já está cadastrado. Tente fazer login ou use outro e-mail.'
          break
        case 'Password should be at least 6 characters':
          registerPasswordError.value = 'A senha deve ter pelo menos 6 caracteres'
          break
        case 'Invalid email':
          registerEmailError.value = 'E-mail inválido'
          break
        case 'Signup not allowed for this instance':
          registerErrorMessage.value = 'Cadastro não permitido. Entre em contato com o administrador.'
          break
        case 'Email rate limit exceeded':
          registerErrorMessage.value = 'Muitas tentativas de cadastro. Aguarde alguns minutos antes de tentar novamente.'
          break
        default:
          registerErrorMessage.value = `Erro ao criar conta: ${error.message}`
      }
      return
    }

    if (data?.user) {
      // Verificar se precisa confirmar email
      if (!data.session) {
        registerSuccessMessage.value = 'Conta criada com sucesso! Verifique seu e-mail para confirmar o cadastro antes de fazer login.'
        
        // Limpar formulário
        registerForm.value.name = ''
        registerForm.value.email = ''
        registerForm.value.password = ''
        registerForm.value.confirmPassword = ''
        
        // Mudar para aba de login após alguns segundos
        setTimeout(() => {
          activeTab.value = 'login'
        }, 3000)
      } else {
        // Usuário já está logado automaticamente
        registerSuccessMessage.value = 'Conta criada e login realizado com sucesso! Redirecionando...'
        
        // Limpar formulário
        registerForm.value.name = ''
        registerForm.value.email = ''
        registerForm.value.password = ''
        registerForm.value.confirmPassword = ''
        
        // O redirecionamento será feito automaticamente pelo useAuth
      }
    }

  } catch (error) {
    console.error('Erro no registro:', error)
    registerErrorMessage.value = 'Erro interno do sistema. Tente novamente em alguns instantes.'
  } finally {
    isRegisterLoading.value = false
  }
}

// Classes dinâmicas para os botões das abas
const tabButtonClasses = computed(() => {
  return (tab: 'login' | 'register') => {
    const baseClasses = [
      'flex-1',
      'py-2.5',
      'px-4',
      'text-sm',
      'font-medium',
      'rounded-md',
      'transition-all',
      'duration-200',
      'focus:outline-none',
      'focus:ring-2',
      'focus:ring-orange-500',
      'focus:ring-offset-1'
    ]

    const activeClasses = activeTab.value === tab
      ? [
          'bg-white',
          'text-orange-700',
          'shadow-sm'
        ]
      : [
          'text-text-600',
          'hover:text-text-800',
          'hover:bg-surface-200'
        ]

    return [...baseClasses, ...activeClasses].join(' ')
  }
})
</script>