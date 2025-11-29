export default defineNuxtPlugin(async (nuxtApp) => {
  const { checkAuth, isAuthenticated } = useAuth();

  // Check authentication status on app load
  // Only run on client side
  if (process.client) {
    try {
      await checkAuth();
      if (isAuthenticated.value) {
        console.log("Auth check completed. User authenticated: true");
      } else {
        console.log("Auth check completed. User authenticated: false");
      }
    } catch (err) {
      console.log("Auth check error:", err?.message || err);
    }
  }
});
