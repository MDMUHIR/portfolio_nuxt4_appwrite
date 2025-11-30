<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <!-- Header -->
      <div class="mb-12">
        <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
          Blog Admin
        </h1>
        <p class="text-xl text-slate-300">
          Create, edit, and manage your blog posts
        </p>
      </div>

      <!-- Create New Post Button -->
      <button
        @click="toggleForm"
        class="mb-8 bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
      >
        {{ showForm ? "✕ Close Form" : "+ New Blog Post" }}
      </button>

      <!-- Form -->
      <div v-if="showForm" class="bg-slate-800 rounded-lg p-8 mb-8 shadow-xl">
        <h2 class="text-2xl font-bold text-white mb-6">
          {{ editingPost ? "Edit Post" : "Create New Post" }}
        </h2>

        <form @submit.prevent="savePost" class="space-y-6">
          <!-- Title -->
          <div>
            <label class="block text-white font-semibold mb-2">Title *</label>
            <input
              v-model="formData.title"
              type="text"
              placeholder="Post title"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <!-- Slug -->
          <div>
            <label class="block text-white font-semibold mb-2">Slug</label>
            <input
              v-model="formData.slug"
              type="text"
              placeholder="post-url-slug (auto-generated if empty)"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- Excerpt -->
          <div>
            <label class="block text-white font-semibold mb-2">Excerpt *</label>
            <textarea
              v-model="formData.excerpt"
              placeholder="Short description for preview"
              rows="2"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            ></textarea>
          </div>

          <!-- Content -->
          <div>
            <label class="block text-white font-semibold mb-2">Content *</label>
            <textarea
              v-model="formData.content"
              placeholder="Full blog post content"
              rows="10"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
              required
            ></textarea>
          </div>

          <!-- Image Upload -->
          <div>
            <label class="block text-white font-semibold mb-2"
              >Featured Image</label
            >
            <input
              type="file"
              accept="image/*"
              @change="handleImageUpload"
              class="block w-full text-sm text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-blue-600 file:text-white hover:file:bg-blue-700"
            />
            <div v-if="formData.image" class="mt-4 text-slate-300">
              ✓ Image selected: {{ formData.image.name }}
            </div>
          </div>

          <!-- Author -->
          <div>
            <label class="block text-white font-semibold mb-2">Author</label>
            <input
              v-model="formData.author"
              type="text"
              placeholder="Author name"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- Tags -->
          <div>
            <label class="block text-white font-semibold mb-2"
              >Tags (comma-separated)</label
            >
            <input
              v-model="tagsInput"
              type="text"
              placeholder="javascript, vue, web-dev"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <!-- Status -->
          <div>
            <label class="block text-white font-semibold mb-2">Status</label>
            <select
              v-model="formData.status"
              class="w-full bg-slate-700 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          <!-- Buttons -->
          <div class="flex gap-4">
            <button
              type="submit"
              class="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              {{ editingPost ? "Update Post" : "Create Post" }}
            </button>
            <button
              type="button"
              @click="resetForm"
              class="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors duration-200"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>

      <!-- Loading State -->
      <div v-if="loading" class="text-center py-12">
        <div
          class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"
        ></div>
        <p class="text-slate-300 mt-4">Loading blog posts...</p>
      </div>

      <!-- Error State -->
      <div
        v-else-if="error"
        class="bg-red-500 bg-opacity-20 border border-red-500 rounded-lg p-6 text-red-200 mb-8"
      >
        <p>Error: {{ error }}</p>
      </div>

      <!-- Blog Posts List -->
      <div v-else class="space-y-4">
        <h2 class="text-2xl font-bold text-white mb-6">Your Blog Posts</h2>
        <div
          v-if="blogPosts.length === 0"
          class="text-center py-8 text-slate-400"
        >
          <p>No blog posts yet. Create your first post!</p>
        </div>

        <div
          v-for="post in blogPosts"
          :key="post.$id"
          class="bg-slate-800 rounded-lg p-6 flex justify-between items-start"
        >
          <div class="flex-1">
            <h3 class="text-xl font-bold text-white mb-2">{{ post.title }}</h3>
            <p class="text-slate-400 mb-2 line-clamp-2">{{ post.excerpt }}</p>
            <div class="flex items-center gap-4 text-sm text-slate-500">
              <span>{{ formatDate(post.$createdAt) }}</span>
              <span
                :class="[
                  'px-3 py-1 rounded-full',
                  post.status === 'published'
                    ? 'bg-green-500 bg-opacity-20 text-green-300'
                    : 'bg-yellow-500 bg-opacity-20 text-yellow-300',
                ]"
              >
                {{ post.status }}
              </span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-2 ml-4">
            <button
              @click="editPost(post)"
              class="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Edit
            </button>
            <button
              @click="deletePostConfirm(post.$id)"
              class="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from "vue";
// import { useBlogPosts } from "~/composables/useBlogPosts";

const {
  blogPosts,
  loading,
  error,
  fetchBlogPosts,
  createBlogPost,
  updateBlogPost,
  deleteBlogPost,
} = useBlogPosts();

const showForm = ref(false);
const editingPost = ref(null);
const tagsInput = ref("");
const formData = reactive({
  title: "",
  slug: "",
  excerpt: "",
  content: "",
  image: null,
  author: "Admin",
  tags: [],
  status: "published",
  imageId: null,
});

const toggleForm = () => {
  showForm.value = !showForm.value;
  if (!showForm.value) {
    resetForm();
  }
};

const handleImageUpload = (event) => {
  const file = event.target.files?.[0];
  if (file) {
    formData.image = file;
  }
};

const savePost = async () => {
  try {
    if (editingPost.value) {
      await updateBlogPost(editingPost.value.$id, {
        ...formData,
        tags: tagsInput.value
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t),
      });
    } else {
      await createBlogPost({
        ...formData,
        tags: tagsInput.value
          .split(",")
          .map((t) => t.trim())
          .filter((t) => t),
      });
    }
    resetForm();
    showForm.value = false;
    await fetchBlogPosts();
  } catch (err) {
    console.error("Error saving post:", err);
  }
};

const editPost = (post) => {
  editingPost.value = post;
  formData.title = post.title;
  formData.slug = post.slug;
  formData.excerpt = post.excerpt;
  formData.content = post.content;
  formData.author = post.author;
  formData.status = post.status;
  formData.imageId = post.imageId;
  tagsInput.value = post.tags?.join(", ") || "";
  showForm.value = true;
};

const resetForm = () => {
  editingPost.value = null;
  formData.title = "";
  formData.slug = "";
  formData.excerpt = "";
  formData.content = "";
  formData.image = null;
  formData.author = "Admin";
  formData.tags = [];
  formData.status = "published";
  formData.imageId = null;
  tagsInput.value = "";
};

const deletePostConfirm = async (id) => {
  if (confirm("Are you sure you want to delete this post?")) {
    try {
      await deleteBlogPost(id);
      await fetchBlogPosts();
    } catch (err) {
      console.error("Error deleting post:", err);
    }
  }
};

// Initial fetch
fetchBlogPosts();

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};
</script>
