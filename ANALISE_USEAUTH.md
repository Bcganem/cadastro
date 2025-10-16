# 🔍 Análise Completa do Composable `useAuth`

## 📋 Visão Geral
O `useAuth` é um composable Vue.js que gerencia toda a autenticação da aplicação usando Supabase como backend. Ele centraliza o estado de autenticação e fornece métodos para login, logout e verificação de sessão.

## 🏗️ Estados Reativos Gerenciados

### **Estados Principais:**
```typescript
const user = ref<User | null>(null)        // Dados do usuário logado
const session = ref<Session | null>(null)  // Sessão ativa do Supabase
const loading = ref(false)                 // Estado de carregamento
```

### **Estado Computado:**
```typescript
const isAuthenticated = computed(() => !!user.value)  // Verifica se está logado
```

## 🎯 Funções Gerenciadas

### **1. 🔐 `login(email, password)` - Autenticação**
- **Função**: Realizar login com email e senha
- **Processo**:
  - Inicializa o auth se necessário
  - Chama `$supabase.auth.signInWithPassword()`
  - Atualiza estados `user` e `session`
  - Retorna `{ data, error }`
- **Tratamento de Erro**: Captura e retorna erros do Supabase
- **Loading**: Gerencia estado de carregamento

### **2. 🚪 `logout()` - Desconexão**
- **Função**: Realizar logout do usuário
- **Processo**:
  - Chama `$supabase.auth.signOut()`
  - Limpa estados (`user = null`, `session = null`)
  - Redireciona automaticamente para `/login`
- **Tratamento de Erro**: Retorna erros se houver falha
- **Loading**: Gerencia estado de carregamento

### **3. 🔄 `getSession()` - Verificação de Sessão**
- **Função**: Verificar sessão atual no Supabase
- **Processo**:
  - Chama `$supabase.auth.getSession()`
  - Atualiza estados locais com dados da sessão
  - Retorna `{ session, error }`
- **Uso**: Verificação inicial da aplicação

### **4. 👤 `getCurrentUser()` - Dados do Usuário**
- **Função**: Obter dados atuais do usuário
- **Processo**:
  - Chama `$supabase.auth.getUser()`
  - Retorna `{ user, error }`
- **Uso**: Quando precisa de dados atualizados do usuário

### **5. 🚀 `initialize()` - Inicialização**
- **Função**: Inicializar sistema de autenticação
- **Processo**:
  - Executa apenas no cliente (`process.client`)
  - Verifica sessão existente com `getSession()`
  - Configura listener `onAuthStateChange`
  - Gerencia redirecionamentos automáticos
- **Redirecionamentos**:
  - `SIGNED_IN` + em `/login` → vai para `/`
  - `SIGNED_OUT` + não em `/login` → vai para `/login`

### **6. 🛡️ `requireAuth()` - Middleware de Proteção**
- **Função**: Verificar se usuário tem permissão
- **Processo**:
  - Verifica `isAuthenticated.value`
  - Lança erro 401 se não autenticado
- **Uso**: Proteção de rotas e componentes

## 🔄 Gerenciamento de Estado de Autenticação

### **Event Listeners:**
```typescript
$supabase.auth.onAuthStateChange(async (event, currentSession) => {
  // Eventos monitorados:
  // - SIGNED_IN: Usuário fez login
  // - SIGNED_OUT: Usuário fez logout
  // - TOKEN_REFRESHED: Token foi renovado
})
```

### **Redirecionamentos Automáticos:**
- **Login bem-sucedido**: `/login` → `/`
- **Logout**: Qualquer página → `/login`

## 📤 Interface Pública (Return)

### **Estados Expostos:**
```typescript
{
  user: readonly(user),           // Dados do usuário (readonly)
  session: readonly(session),     // Sessão ativa (readonly)
  loading: readonly(loading),     // Estado loading (readonly)
  isAuthenticated,               // Computed: está logado?
}
```

### **Métodos Expostos:**
```typescript
{
  login,          // Fazer login
  logout,         // Fazer logout
  getSession,     // Verificar sessão
  getCurrentUser, // Obter dados do usuário
  initialize,     // Inicializar auth
  requireAuth     // Middleware de proteção
}
```

## 🔧 Integração com Supabase

### **Dependências:**
- `@supabase/supabase-js` - Client do Supabase
- `useNuxtApp()` - Acesso ao plugin Supabase

### **Métodos Supabase Utilizados:**
- `signInWithPassword()` - Login
- `signOut()` - Logout
- `getSession()` - Verificar sessão
- `getUser()` - Dados do usuário
- `onAuthStateChange()` - Escutar mudanças

## 🎯 Casos de Uso

### **1. Login de Usuário:**
```typescript
const { login, loading, user } = useAuth()
await login('user@email.com', 'password')
```

### **2. Verificar Status:**
```typescript
const { isAuthenticated, user } = useAuth()
if (isAuthenticated.value) {
  console.log('Usuário logado:', user.value.email)
}
```

### **3. Logout:**
```typescript
const { logout } = useAuth()
await logout() // Redireciona automaticamente
```

### **4. Proteção de Rota:**
```typescript
const { requireAuth } = useAuth()
requireAuth() // Lança erro se não autenticado
```

## ⚡ Características Técnicas

### **Reatividade:**
- ✅ Estados reativos com `ref()`
- ✅ Estado computado com `computed()`
- ✅ Estados readonly para proteção

### **Performance:**
- ✅ Inicialização lazy (só quando necessário)
- ✅ Verificação `process.client` para SSR
- ✅ Loading states para feedback

### **Segurança:**
- ✅ Estados readonly expostos
- ✅ Tratamento de erros completo
- ✅ Middleware de proteção
- ✅ Limpeza de estado no logout

### **UX/UI:**
- ✅ Redirecionamentos automáticos
- ✅ Estados de loading
- ✅ Persistência de sessão
- ✅ Feedback de erros

## 🚀 Resumo das Responsabilidades

O `useAuth` é responsável por:

1. **Gerenciar Estado**: User, session, loading, isAuthenticated
2. **Autenticação**: Login e logout com Supabase
3. **Verificação**: Sessão e dados do usuário
4. **Inicialização**: Setup automático da auth
5. **Navegação**: Redirecionamentos baseados no estado
6. **Proteção**: Middleware para rotas protegidas
7. **Reatividade**: Estados reativos para toda a aplicação
8. **Error Handling**: Tratamento completo de erros

É o **centro de controle** de toda a autenticação da aplicação! 🎯