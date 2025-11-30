export default defineNuxtRouteMiddleware(async (to) => {
  // Only protect /admin routes (excluding /admin/login)
  if (!to.path.startsWith("/admin") || to.path === "/admin/login") {
    return;
  }

  // Skip middleware on server-side rendering
  if (useRequestEvent()) {
    return;
  }

  const { isAuthenticated, initializeAuth, loading } = useAuth();

  // Initialize authentication if not already done
  if (!loading.value) {
    await initializeAuth();
  }

  // Wait for authentication to complete if still loading
  if (loading.value) {
    await nextTick(() => {});
  }

  // If user is not authenticated, redirect to login
  if (!isAuthenticated.value) {
    return navigateTo("/admin/login");
  }
});
