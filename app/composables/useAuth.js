import { ref, onMounted } from "vue";
import { account } from "~/utils/appwrite";

const STORAGE_KEY = "nuxt_auth_user";

export const useAuth = () => {
  const user = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const isAuthenticated = ref(false);

  // Helpers
  const saveUser = (data) => {
    if (process.client) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
      } catch {}
    }
  };

  const loadUser = () => {
    if (!process.client) return null;

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  };

  const clearUser = () => {
    if (process.client) {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {}
    }
  };

  // Check active Appwrite session
  const verifySession = async () => {
    try {
      return await account.get();
    } catch {
      return null;
    }
  };

  // Restore session on page load
  const initializeAuth = async () => {
    loading.value = true;

    try {
      // Try Appwrite first
      const currentUser = await verifySession();
      if (currentUser) {
        user.value = currentUser;
        isAuthenticated.value = true;
        saveUser(currentUser);
        return;
      }

      // Try localStorage fallback
      const storedUser = loadUser();
      if (storedUser) {
        const verified = await verifySession();
        if (verified) {
          user.value = verified;
          isAuthenticated.value = true;
          saveUser(verified);
        } else {
          clearUser();
        }
      }
    } finally {
      loading.value = false;
    }
  };

  // Login
  const login = async (email, password) => {
    loading.value = true;
    error.value = null;

    try {
      await account.createEmailPasswordSession(email, password);

      const currentUser = await account.get();
      user.value = currentUser;
      isAuthenticated.value = true;
      saveUser(currentUser);
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  };

  // Logout
  const logout = async () => {
    loading.value = true;
    error.value = null;

    try {
      await account.deleteSession("current");
      user.value = null;
      isAuthenticated.value = false;
      clearUser();
    } catch (err) {
      error.value = err;
    } finally {
      loading.value = false;
    }
  };

  onMounted(initializeAuth);

  return {
    user,
    loading,
    error,
    isAuthenticated,
    login,
    logout,
    initializeAuth,
    verifySession,
  };
};
