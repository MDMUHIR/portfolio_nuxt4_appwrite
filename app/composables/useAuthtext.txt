import { ref } from "vue";
import { account } from "~/utils/appwrite";

export const useAuth = () => {
  const user = ref(null);
  const loading = ref(false);
  const error = ref(null);
  const isAuthenticated = ref(false);

  // Check if user is authenticated
  const checkAuth = async () => {
    loading.value = true;
    error.value = null;
    try {
      // Check session storage first to avoid unnecessary API calls
      if (process.client) {
        const stored = sessionStorage.getItem("authUser");
        if (stored) {
          try {
            user.value = JSON.parse(stored);
            isAuthenticated.value = true;
            console.log("User authenticated from session storage");
            loading.value = false;
            return user.value;
          } catch (parseErr) {
            console.log("Could not restore user from storage");
          }
        }
      }

      // Only call API if no cached session
      const currentUser = await account.get();
      user.value = currentUser;
      isAuthenticated.value = true;
      // Store user in session storage as backup
      if (process.client) {
        sessionStorage.setItem("authUser", JSON.stringify(currentUser));
      }
      return currentUser;
    } catch (err) {
      // Expected error when user is not authenticated - don't log as error
      if (err.code === 401 || err.message.includes("Unauthorized")) {
        console.log("User not authenticated");
      } else {
        error.value = err.message;
        console.error("Auth check error:", err);
      }

      user.value = null;
      isAuthenticated.value = false;
      return null;
    } finally {
      loading.value = false;
    }
  };

  // Register new admin user
  //   const register = async (email, password, name = "") => {
  //     loading.value = true;
  //     error.value = null;
  //     try {
  //       const newUser = await account.create("unique()", email, password, name);
  //       user.value = newUser;
  //       isAuthenticated.value = true;
  //       return newUser;
  //     } catch (err) {
  //       error.value = err.message;
  //       console.error("Registration error:", err);
  //       throw err;
  //     } finally {
  //       loading.value = false;
  //     }
  //   };

  // Login
  const login = async (email, password) => {
    console.log(email, password);

    loading.value = true;
    error.value = null;
    try {
      // First, try to delete any existing session to prevent "session is active" error
      try {
        await account.deleteSession("current");
        // Give the server time to process the deletion
        await new Promise((resolve) => setTimeout(resolve, 500));
      } catch (deleteErr) {
        // If there's no session or other error, that's okay - continue
        console.log("Session deletion info:", deleteErr.message);
      }

      // Now create the new session
      const session = await account.createEmailPasswordSession(email, password);
      const currentUser = await account.get();
      user.value = currentUser;
      isAuthenticated.value = true;

      // Store user in session storage as backup
      if (process.client) {
        sessionStorage.setItem("authUser", JSON.stringify(currentUser));
        sessionStorage.setItem("sessionId", session.$id);
      }

      return currentUser;
    } catch (err) {
      error.value = err.message;
      console.error("Login error:", err);
      throw err;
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

      // Clear session storage
      if (process.client) {
        sessionStorage.removeItem("authUser");
        sessionStorage.removeItem("sessionId");
      }

      return true;
    } catch (err) {
      error.value = err.message;
      console.error("Logout error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Update user profile
  const updateUserProfile = async (data) => {
    loading.value = true;
    error.value = null;
    try {
      const updatedUser = await account.updateName(
        data.name || user.value.name
      );
      user.value = updatedUser;
      return updatedUser;
    } catch (err) {
      error.value = err.message;
      console.error("Profile update error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Update password
  const updatePassword = async (oldPassword, newPassword) => {
    loading.value = true;
    error.value = null;
    try {
      await account.updatePassword(newPassword, oldPassword);
      return true;
    } catch (err) {
      error.value = err.message;
      console.error("Password update error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    loading,
    error,
    isAuthenticated,
    checkAuth,
    // register,
    login,
    logout,
    // updateUserProfile,
    // updatePassword,
  };
};
