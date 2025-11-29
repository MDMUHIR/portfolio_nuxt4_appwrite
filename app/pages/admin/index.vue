<script setup>
import { ref, onMounted } from "vue";

definePageMeta({
  layout: "admin",
  middleware: "admin",
});

const {
  profile,
  loading,
  error,
  fetchProfile,
  updateProfile,
  updateProfileImage,
} = useProfile();

const { user, logout } = useAuth();

const formData = ref({
  name: "",
  bio: "",
});

const showLogoutModal = ref(false);

const imageFile = ref(null);
const imagePreview = ref(null);
const submitted = ref(false);
const successMessage = ref("");
const isUpdating = ref(false);

// Load profile on mount
onMounted(async () => {
  try {
    await fetchProfile();
    formData.value = {
      name: profile.value.name || "",
      bio: profile.value.bio || "",
    };
  } catch (err) {
    console.error("Failed to load profile:", err);
  }
});

// Handle image selection
const handleImageChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    imageFile.value = file;

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target.result;
    };
    reader.readAsDataURL(file);
  }
};

// Handle form submission
const handleSubmit = async () => {
  submitted.value = true;
  isUpdating.value = true;
  successMessage.value = "";

  try {
    // Update profile text data
    if (formData.value.name || formData.value.bio) {
      await updateProfile({
        name: formData.value.name,
        bio: formData.value.bio,
      });
    }

    // Update image if selected
    if (imageFile.value) {
      await updateProfileImage(imageFile.value);
      imageFile.value = null;
      imagePreview.value = null;
    }

    successMessage.value = "Profile updated successfully!";
    setTimeout(() => {
      successMessage.value = "";
    }, 3000);
  } catch (err) {
    console.error("Error updating profile:", err);
  } finally {
    isUpdating.value = false;
  }
};

// Remove selected image
const removeImage = () => {
  imageFile.value = null;
  imagePreview.value = null;
};

// Handle logout
const handleLogout = async () => {
  try {
    await logout();
    navigateTo("/admin/login");
  } catch (err) {
    console.error("Logout error:", err);
  }
};
</script>

<template>
  <div
    class="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4 sm:px-6 lg:px-8"
  >
    <div class="max-w-4xl mx-auto">
      <!-- Header with User Info and Logout -->
      <div class="flex justify-between items-center mb-8">
        <div>
          <h1 class="text-4xl font-bold text-white mb-2">Admin Dashboard</h1>
          <p class="text-slate-400">Manage your profile information</p>
        </div>
        <div class="text-right">
          <p class="text-sm text-slate-400 mb-2">Logged in as:</p>
          <p class="text-white font-semibold mb-4"><pre>{{ user}}</pre></p>
          <button
            @click="handleLogout"
            class="bg-red-600 hover:bg-red-700 text-white font-bold px-4 py-2 rounded-lg transition-colors"
          >
            Logout
          </button>
        </div>
      </div>

      <!-- Success Message -->
      <div
        v-if="successMessage"
        class="mb-6 p-4 bg-green-500 bg-opacity-20 border border-green-500 rounded-lg text-green-300"
      >
        {{ successMessage }}
      </div>

      <!-- Error Message -->
      <div
        v-if="error"
        class="mb-6 p-4 bg-red-500 bg-opacity-20 border border-red-500 rounded-lg text-red-300"
      >
        {{ error }}
      </div>

      <!-- Loading State -->
      <div v-if="loading && !profile.$id" class="text-center text-slate-300">
        <p>Loading profile...</p>
      </div>

      <!-- Form -->
      <div
        v-else
        class="bg-slate-800 bg-opacity-50 backdrop-blur rounded-lg p-8 border border-slate-700"
      >
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Profile Name -->
          <div>
            <label class="block text-sm font-medium text-white mb-2">
              Profile Name
            </label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="Your name"
              class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors"
              required
            />
          </div>

          <!-- Bio -->
          <div>
            <label class="block text-sm font-medium text-white mb-2">
              Bio
            </label>
            <textarea
              v-model="formData.bio"
              placeholder="Tell us about yourself..."
              rows="4"
              class="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 transition-colors resize-none"
            ></textarea>
          </div>

          <!-- Image Section -->
          <div>
            <label class="block text-sm font-medium text-white mb-4">
              Profile Image
            </label>

            <!-- Current Image -->
            <div v-if="profile.image && !imagePreview" class="mb-6">
              <p class="text-sm text-slate-400 mb-3">Current Image:</p>
              <img
                :src="profile.image"
                :alt="profile.name"
                class="w-40 h-40 rounded-lg object-cover border border-slate-600"
              />
            </div>

            <!-- Image Preview -->
            <div v-if="imagePreview" class="mb-6">
              <p class="text-sm text-slate-400 mb-3">New Image Preview:</p>
              <img
                :src="imagePreview"
                :alt="profile.name"
                class="w-40 h-40 rounded-lg object-cover border-2 border-blue-500"
              />
            </div>

            <!-- File Input -->
            <div class="mb-4">
              <div
                class="relative flex items-center justify-center border-2 border-dashed border-slate-600 rounded-lg p-6 hover:border-blue-500 transition-colors cursor-pointer"
                @click="$refs.fileInput.click()"
              >
                <div class="text-center">
                  <svg
                    class="mx-auto h-12 w-12 text-slate-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  <p class="mt-2 text-sm text-slate-400">
                    Click to upload or drag and drop
                  </p>
                  <p class="text-xs text-slate-500">PNG, JPG, GIF up to 10MB</p>
                </div>
                <input
                  ref="fileInput"
                  type="file"
                  accept="image/*"
                  class="hidden"
                  @change="handleImageChange"
                />
              </div>
            </div>

            <!-- Remove Image Button -->
            <button
              v-if="imagePreview"
              type="button"
              @click="removeImage"
              class="text-sm text-red-400 hover:text-red-300 font-medium"
            >
              Remove new image
            </button>
          </div>

          <!-- Submit Button -->
          <div class="flex gap-4 pt-6">
            <button
              type="submit"
              :disabled="isUpdating"
              class="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-600 text-white font-bold px-6 py-3 rounded-lg transition-all duration-200 transform hover:scale-105 disabled:scale-100"
            >
              <span v-if="!isUpdating">Save Changes</span>
              <span v-else>Updating...</span>
            </button>
            <NuxtLink
              to="/"
              class="flex-1 border-2 border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-bold px-6 py-3 rounded-lg transition-all duration-200 text-center"
            >
              Cancel
            </NuxtLink>
          </div>
        </form>
      </div>

      <!-- Profile Info Display -->
      <div
        v-if="profile.$id && !loading"
        class="mt-12 bg-slate-800 bg-opacity-50 backdrop-blur rounded-lg p-8 border border-slate-700"
      >
        <h2 class="text-2xl font-bold text-white mb-6">Current Profile</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p class="text-sm text-slate-400 mb-1">Name</p>
            <p class="text-lg text-white font-semibold">{{ profile.name }}</p>
          </div>
          <div>
            <p class="text-sm text-slate-400 mb-1">Bio</p>
            <p class="text-lg text-white font-semibold">
              {{ profile.bio || "Not set" }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Add any additional styles here */
</style>
