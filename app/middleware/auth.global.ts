export default defineNuxtRouteMiddleware(async (to) => {
  // Executar apenas no cliente
  if (process.server) return

  const { isAuthenticated, loading, initialize, isLoggingOut } = useAuth()

  // Se estiver fazendo logout, não interferir
  if (isLoggingOut.value) {
    console.log('Middleware - Logout em andamento, permitindo navegação')
    return
  }

  // Inicializar auth se necessário
  await initialize()

  // Aguardar carregamento inicial com timeout para evitar bloqueio infinito
  let attempts = 0
  while (loading.value && attempts < 10) {
    await new Promise(resolve => setTimeout(resolve, 100))
    attempts++
  }

  // Rotas públicas que não requerem autenticação
  const publicRoutes = ['/login']

  // Verificar se a rota é pública
  const isPublicRoute = publicRoutes.includes(to.path)

  console.log('Middleware - Rota:', to.path, 'Autenticado:', isAuthenticated.value, 'Público:', isPublicRoute, 'Loading:', loading.value)

  // Se usuário está autenticado
  if (isAuthenticated.value) {
    // Se tentar acessar página de login, redirecionar para home
    if (to.path === '/login') {
      console.log('Usuário autenticado tentando acessar login, redirecionando para /')
      return navigateTo('/')
    }
    // Permitir acesso a outras rotas
    return
  }

  // Se usuário não está autenticado e não está carregando
  if (!isAuthenticated.value && !loading.value) {
    // Se tentar acessar rota protegida, redirecionar para login
    if (!isPublicRoute) {
      console.log('Usuário não autenticado tentando acessar rota protegida, redirecionando para login')
      return navigateTo('/login')
    }
    // Permitir acesso a rotas públicas
    console.log('Permitindo acesso à rota pública:', to.path)
    return
  }
})