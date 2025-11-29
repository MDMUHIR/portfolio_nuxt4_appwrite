export default defineNuxtRouteMiddleware(async (to, from) => {
  const { isAuthenticated, checkAuth } = useAuth();

  // Check if user is authenticated
  if (!isAuthenticated.value) {
    await checkAuth();
  }

  // If still not authenticated after checking, redirect to login
  if (!isAuthenticated.value) {
    return navigateTo("/admin/login");
  }
});
