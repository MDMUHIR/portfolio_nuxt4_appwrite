export default defineNuxtPlugin(async (nuxtApp) => {
  // Initialize auth when app loads
  const { initializeAuth } = useAuth();

  try {
    await initializeAuth();
    console.log("[AUTH PLUGIN] Authentication initialized");
  } catch (err) {
    console.error("[AUTH PLUGIN] Failed to initialize authentication:", err);
  }
});
