import { ref } from "vue";
import {
  databases,
  storage,
  DATABASE_ID,
  TABLES,
  BUCKET_ID,
  ID,
  Query,
} from "~/utils/appwrite";

export const useBlogPosts = () => {
  const blogPosts = ref([]);
  const currentPost = ref(null);
  const loading = ref(false);
  const error = ref(null);

  // Fetch all blog posts
  const fetchBlogPosts = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        TABLES.BLOGS,
        [Query.orderDesc("$createdAt")]
      );
      blogPosts.value = response.documents;
      return response.documents;
    } catch (err) {
      error.value = err.message;
      console.error("Error fetching blog posts:", err);
    } finally {
      loading.value = false;
    }
  };

  // Fetch single blog post by ID
  const fetchBlogPostById = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      const post = await databases.getDocument(DATABASE_ID, TABLES.BLOGS, id);
      currentPost.value = post;
      return post;
    } catch (err) {
      error.value = err.message;
      console.error("Error fetching blog post:", err);
    } finally {
      loading.value = false;
    }
  };

  // Create new blog post
  const createBlogPost = async (postData) => {
    loading.value = true;
    error.value = null;
    try {
      const documentId = ID.unique();
      let imageFileId = null;

      // Upload image if provided
      if (postData.image && postData.image instanceof File) {
        const uploadedFile = await storage.createFile(
          BUCKET_ID,
          ID.unique(),
          postData.image
        );
        imageFileId = uploadedFile.$id;
      }

      const newPost = await databases.createDocument(
        DATABASE_ID,
        TABLES.BLOGS,
        documentId,
        {
          title: postData.title,
          slug:
            postData.slug || postData.title.toLowerCase().replace(/\s+/g, "-"),
          content: postData.content,
          excerpt: postData.excerpt,
          imageId: imageFileId,
          author: postData.author || "Admin",
          tags: postData.tags || [],
          status: postData.status || "published",
        }
      );

      blogPosts.value.unshift(newPost);
      return newPost;
    } catch (err) {
      error.value = err.message;
      console.error("Error creating blog post:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Update blog post
  const updateBlogPost = async (id, postData) => {
    loading.value = true;
    error.value = null;
    try {
      let imageFileId = postData.imageId;

      // Handle image replacement
      if (postData.image && postData.image instanceof File) {
        // Delete old image if exists
        if (postData.imageId) {
          try {
            await storage.deleteFile(BUCKET_ID, postData.imageId);
          } catch (err) {
            console.log("Could not delete old image:", err);
          }
        }

        // Upload new image
        const uploadedFile = await storage.createFile(
          BUCKET_ID,
          ID.unique(),
          postData.image
        );
        imageFileId = uploadedFile.$id;
      }

      const updatedPost = await databases.updateDocument(
        DATABASE_ID,
        TABLES.BLOGS,
        id,
        {
          title: postData.title,
          slug:
            postData.slug || postData.title.toLowerCase().replace(/\s+/g, "-"),
          content: postData.content,
          excerpt: postData.excerpt,
          imageId: imageFileId,
          author: postData.author,
          tags: postData.tags || [],
          status: postData.status || "published",
        }
      );

      const index = blogPosts.value.findIndex((p) => p.$id === id);
      if (index !== -1) {
        blogPosts.value[index] = updatedPost;
      }

      return updatedPost;
    } catch (err) {
      error.value = err.message;
      console.error("Error updating blog post:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Delete blog post
  const deleteBlogPost = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      // Get post to find image ID
      const post = await databases.getDocument(DATABASE_ID, TABLES.BLOGS, id);

      // Delete image if exists
      if (post.imageId) {
        try {
          await storage.deleteFile(BUCKET_ID, post.imageId);
        } catch (err) {
          console.log("Could not delete image:", err);
        }
      }

      // Delete document
      await databases.deleteDocument(DATABASE_ID, TABLES.BLOGS, id);

      blogPosts.value = blogPosts.value.filter((p) => p.$id !== id);
      return true;
    } catch (err) {
      error.value = err.message;
      console.error("Error deleting blog post:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Get image URL
  const getImageUrl = (imageFileId) => {
    if (!imageFileId) return null;
    return `https://sgp.cloud.appwrite.io/v1/storage/buckets/${BUCKET_ID}/files/${imageFileId}/preview?project=6927347e00295b76fc7e`;
  };

  return {
    blogPosts,
    currentPost,
    loading,
    error,
    fetchBlogPosts,
    fetchBlogPostById,
    createBlogPost,
    updateBlogPost,
    deleteBlogPost,
    getImageUrl,
  };
};
