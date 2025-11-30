<script setup>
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

const formData = ref({
  name: "",
  bio: "",
});

const imageFile = ref(null);
const imagePreview = ref(null);
const submitted = ref(false);
const successMessage = ref("");
const isUpdating = ref(false);
const showCurrentProfile = ref(false);

// Validation state
const errors = ref({
  name: [],
  bio: [],
  image: [],
});

const validateForm = () => {
  errors.value = { name: [], bio: [], image: [] };
  let isValid = true;

  if (!formData.value.name || formData.value.name.trim().length < 2) {
    errors.value.name.push("Name must be at least 2 characters long");
    isValid = false;
  }

  if (formData.value.bio && formData.value.bio.trim().length > 500) {
    errors.value.bio.push("Bio cannot exceed 500 characters");
    isValid = false;
  }

  if (imageFile.value) {
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (imageFile.value.size > maxSize) {
      errors.value.image.push("Image size must not exceed 10MB");
      isValid = false;
    }
  }

  return isValid;
};

// Load profile on mount
onMounted(async () => {
  try {
    await fetchProfile();
    if (profile.value) {
      formData.value = {
        name: profile.value.name || "",
        bio: profile.value.bio || "",
      };
    }
  } catch (err) {
    console.error("Failed to load profile:", err);
  }
});

// Handle image selection
const handleImageChange = (event) => {
  const file = event.target.files[0];
  if (file) {
    // Validate file type
    if (!file.type.startsWith("image/")) {
      errors.value.image.push("Please select a valid image file");
      return;
    }

    const maxSize = 10 * 1024 * 1024; // 10MB
    if (file.size > maxSize) {
      errors.value.image.push("Image size must not exceed 10MB");
      return;
    }

    imageFile.value = file;

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      imagePreview.value = e.target.result;
    };
    reader.readAsDataURL(file);

    // Clear any previous image errors
    errors.value.image = [];
  }
};

// Handle form submission
const handleSubmit = async () => {
  submitted.value = true;
  isUpdating.value = true;
  successMessage.value = "";
  errors.value = { name: [], bio: [], image: [] };

  if (!validateForm()) {
    isUpdating.value = false;
    return;
  }

  try {
    let hasChanges = false;

    // Update profile text data only if there are changes
    const updatedData = {
      name: formData.value.name.trim(),
      bio: formData.value.bio.trim(),
    };

    if (
      updatedData.name !== profile.value.name ||
      updatedData.bio !== profile.value.bio
    ) {
      await updateProfile(updatedData);
      hasChanges = true;
    }

    // Update image if selected
    if (imageFile.value) {
      await updateProfileImage(imageFile.value);
      hasChanges = true;
      imageFile.value = null;
      imagePreview.value = null;
    }

    if (hasChanges) {
      successMessage.value = "Profile updated successfully!";
      setTimeout(() => {
        successMessage.value = "";
      }, 4000);
    } else {
      successMessage.value = "No changes were made.";
      setTimeout(() => {
        successMessage.value = "";
      }, 3000);
    }
  } catch (err) {
    console.error("Error updating profile:", err);
    // Handle specific error types if provided by the API
    if (err.errors) {
      Object.keys(err.errors).forEach((key) => {
        errors.value[key] = err.errors[key];
      });
    }
  } finally {
    isUpdating.value = false;
  }
};

// Remove selected image
const removeImage = () => {
  imageFile.value = null;
  imagePreview.value = null;
  errors.value.image = [];
};

// Clear all errors
const clearErrors = () => {
  errors.value = { name: [], bio: [], image: [] };
};

watch(
  formData,
  () => {
    clearErrors();
  },
  { deep: true }
);
</script>

<template>
  <div
    class="main min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-12 px-4 sm:px-6 lg:px-8"
  >
    <!-- Success Message -->
    <UAlert v-if="successMessage" variant="soft" color="green" class="mb-6">
      <template #default>
        {{ successMessage }}
      </template>
    </UAlert>

    <!-- Error Message -->
    <UAlert v-if="error" variant="soft" color="red" class="mb-6">
      <template #default>
        {{ error }}
      </template>
    </UAlert>

    <!-- Loading State -->
    <div
      v-if="loading && !profile.$id"
      class="flex justify-center items-center py-20"
    >
      <div class="flex flex-col items-center space-y-4">
        <div
          class="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"
        ></div>
        <p class="text-slate-300">Loading profile...</p>
      </div>
    </div>

    <!-- Profile Form -->
    <div v-else class="max-w-4xl mx-auto">
      <div
        class="bg-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700/50"
      >
        <div class="flex items-center justify-between mb-8">
          <h1 class="text-3xl font-bold text-white">Profile Settings</h1>
          <button
            v-if="!showCurrentProfile"
            @click="showCurrentProfile = true"
            class="text-sm text-blue-400 hover:text-blue-300 font-medium flex items-center gap-2"
          >
            <UIcon name="i-heroicons-eye" class="w-4 h-4" />
            Show Current Profile
          </button>
        </div>

        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Profile Name -->
          <div>
            <label class="block text-sm font-semibold text-white mb-2">
              Profile Name
            </label>
            <input
              v-model="formData.name"
              type="text"
              placeholder="Enter your full name"
              class="w-full px-4 py-3 bg-slate-700/80 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-200"
              :class="{ 'border-red-500': errors.name.length > 0 }"
            />
            <div v-if="errors.name.length" class="mt-2">
              <p
                v-for="errorMsg in errors.name"
                :key="errorMsg"
                class="text-sm text-red-400"
              >
                {{ errorMsg }}
              </p>
            </div>
          </div>

          <!-- Bio -->
          <div>
            <label class="block text-sm font-semibold text-white mb-2"
              >Bio</label
            >
            <textarea
              v-model="formData.bio"
              placeholder="Tell us about yourself..."
              rows="4"
              maxlength="500"
              class="w-full px-4 py-3 bg-slate-700/80 border border-slate-600 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-200 resize-none"
              :class="{ 'border-red-500': errors.bio.length > 0 }"
            ></textarea>
            <div class="mt-2 text-right">
              <p class="text-xs text-slate-400">
                {{ formData.bio.length }}/500 characters
              </p>
            </div>
            <div v-if="errors.bio.length" class="mt-2">
              <p
                v-for="errorMsg in errors.bio"
                :key="errorMsg"
                class="text-sm text-red-400"
              >
                {{ errorMsg }}
              </p>
            </div>
          </div>

          <!-- Profile Image -->
          <div>
            <label class="block text-sm font-semibold text-white mb-4"
              >Profile Image</label
            >

            <!-- Current Image Display -->
            <div v-if="profile.image && !imagePreview" class="mb-6">
              <p class="text-sm text-slate-400 mb-4">Current Profile Image:</p>
              <div class="relative inline-block">
                <img
                  :src="profile.image"
                  :alt="profile.name"
                  class="w-48 h-48 rounded-xl object-cover border-2 border-slate-600/50"
                />
              </div>
            </div>

            <!-- Image Preview -->
            <div v-if="imagePreview" class="mb-6">
              <p class="text-sm text-slate-400 mb-4">New Image Preview:</p>
              <div class="relative inline-block">
                <img
                  :src="imagePreview"
                  :alt="profile.name"
                  class="w-48 h-48 rounded-xl object-cover border-2 border-blue-500"
                />
                <button
                  @click="removeImage"
                  type="button"
                  class="absolute -top-2 -right-2 bg-red-600 hover:bg-red-700 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-medium transition-colors"
                  title="Remove image"
                >
                  <UIcon name="i-heroicons-x-mark" class="w-4 h-4" />
                </button>
              </div>
            </div>

            <!-- File Upload Area -->
            <div v-if="!imagePreview" class="relative">
              <input
                ref="fileInput"
                type="file"
                accept="image/*"
                class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                @change="handleImageChange"
              />
              <div
                class="border-2 border-dashed border-slate-600 rounded-xl p-10 text-center hover:border-blue-500 hover:bg-slate-700/20 transition-all duration-200 cursor-pointer"
              >
                <UIcon
                  name="i-heroicons-plus"
                  class="mx-auto h-16 w-16 text-slate-400 mb-4"
                />
                <p class="text-sm font-medium text-slate-300">
                  Click to upload a new profile image
                </p>
                <p class="text-xs text-slate-500 mt-1">
                  PNG, JPG, GIF. Maximum size: 10MB
                </p>
              </div>
            </div>

            <div v-if="errors.image.length" class="mt-2">
              <p
                v-for="errorMsg in errors.image"
                :key="errorMsg"
                class="text-sm text-red-400"
              >
                {{ errorMsg }}
              </p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-col sm:flex-row gap-4 pt-8">
            <button
              type="submit"
              :disabled="isUpdating"
              class="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 disabled:from-slate-600 disabled:to-slate-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-60"
            >
              <UIcon
                v-if="isUpdating"
                name="i-heroicons-arrow-path"
                class="w-4 h-4 animate-spin"
              />
              <span>{{
                isUpdating ? "Updating Profile..." : "Save Changes"
              }}</span>
            </button>
            <NuxtLink
              to="/"
              class="flex-1 border-2 border-slate-600 hover:border-slate-500 text-slate-300 hover:text-white font-bold py-3 px-8 rounded-xl transition-all duration-200 text-center flex items-center justify-center"
            >
              Cancel
            </NuxtLink>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
