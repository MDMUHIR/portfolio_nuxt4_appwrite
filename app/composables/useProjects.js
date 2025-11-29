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

export const useProjects = () => {
  const projects = ref([]);
  const currentProject = ref(null);
  const loading = ref(false);
  const error = ref(null);

  // Fetch all projects
  const fetchProjects = async () => {
    loading.value = true;
    error.value = null;
    try {
      const response = await databases.listDocuments(
        DATABASE_ID,
        TABLES.PROJECTS,
        [Query.orderDesc("$createdAt")]
      );
      projects.value = response.documents;
      return response.documents;
    } catch (err) {
      error.value = err.message;
      console.error("Error fetching projects:", err);
    } finally {
      loading.value = false;
    }
  };

  // Fetch single project by ID
  const fetchProjectById = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      const project = await databases.getDocument(
        DATABASE_ID,
        TABLES.PROJECTS,
        id
      );
      currentProject.value = project;
      return project;
    } catch (err) {
      error.value = err.message;
      console.error("Error fetching project:", err);
    } finally {
      loading.value = false;
    }
  };

  // Create new project
  const createProject = async (projectData) => {
    loading.value = true;
    error.value = null;
    try {
      const imageFileIds = [];

      // Upload images if provided
      if (projectData.images && projectData.images.length > 0) {
        for (const image of projectData.images) {
          if (image instanceof File) {
            const uploadedFile = await storage.createFile(
              BUCKET_ID,
              ID.unique(),
              image
            );
            imageFileIds.push(uploadedFile.$id);
          }
        }
      }

      // Upload thumbnail if provided
      let thumbnailFileId = null;
      if (projectData.thumbnail && projectData.thumbnail instanceof File) {
        const uploadedFile = await storage.createFile(
          BUCKET_ID,
          ID.unique(),
          projectData.thumbnail
        );
        thumbnailFileId = uploadedFile.$id;
      }

      const newProject = await databases.createDocument(
        DATABASE_ID,
        TABLES.PROJECTS,
        ID.unique(),
        {
          title: projectData.title,
          slug:
            projectData.slug ||
            projectData.title.toLowerCase().replace(/\s+/g, "-"),
          description: projectData.description,
          shortDescription: projectData.shortDescription,
          thumbnailId: thumbnailFileId,
          imageIds: imageFileIds,
          technologies: projectData.technologies || [],
          liveUrl: projectData.liveUrl || "",
          githubUrl: projectData.githubUrl || "",
          category: projectData.category || "other",
          featured: projectData.featured || false,
          status: projectData.status || "completed",
        }
      );

      projects.value.unshift(newProject);
      return newProject;
    } catch (err) {
      error.value = err.message;
      console.error("Error creating project:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Update project
  const updateProject = async (id, projectData) => {
    loading.value = true;
    error.value = null;
    try {
      let imageFileIds = projectData.imageIds || [];

      // Handle image updates
      if (projectData.images && projectData.images.length > 0) {
        // Delete old images
        for (const imageId of imageFileIds) {
          try {
            await storage.deleteFile(BUCKET_ID, imageId);
          } catch (err) {
            console.log("Could not delete old image:", err);
          }
        }

        // Upload new images
        imageFileIds = [];
        for (const image of projectData.images) {
          if (image instanceof File) {
            const uploadedFile = await storage.createFile(
              BUCKET_ID,
              ID.unique(),
              image
            );
            imageFileIds.push(uploadedFile.$id);
          }
        }
      }

      // Handle thumbnail replacement
      let thumbnailFileId = projectData.thumbnailId;
      if (projectData.thumbnail && projectData.thumbnail instanceof File) {
        if (projectData.thumbnailId) {
          try {
            await storage.deleteFile(BUCKET_ID, projectData.thumbnailId);
          } catch (err) {
            console.log("Could not delete old thumbnail:", err);
          }
        }

        const uploadedFile = await storage.createFile(
          BUCKET_ID,
          ID.unique(),
          projectData.thumbnail
        );
        thumbnailFileId = uploadedFile.$id;
      }

      const updatedProject = await databases.updateDocument(
        DATABASE_ID,
        TABLES.PROJECTS,
        id,
        {
          title: projectData.title,
          slug:
            projectData.slug ||
            projectData.title.toLowerCase().replace(/\s+/g, "-"),
          description: projectData.description,
          shortDescription: projectData.shortDescription,
          thumbnailId: thumbnailFileId,
          imageIds: imageFileIds,
          technologies: projectData.technologies || [],
          liveUrl: projectData.liveUrl || "",
          githubUrl: projectData.githubUrl || "",
          category: projectData.category || "other",
          featured: projectData.featured || false,
          status: projectData.status || "completed",
        }
      );

      const index = projects.value.findIndex((p) => p.$id === id);
      if (index !== -1) {
        projects.value[index] = updatedProject;
      }

      return updatedProject;
    } catch (err) {
      error.value = err.message;
      console.error("Error updating project:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Delete project
  const deleteProject = async (id) => {
    loading.value = true;
    error.value = null;
    try {
      const project = await databases.getDocument(
        DATABASE_ID,
        COLLECTIONS.PROJECTS,
        id
      );

      // Delete all images
      if (project.imageIds && project.imageIds.length > 0) {
        for (const imageId of project.imageIds) {
          try {
            await storage.deleteFile(BUCKET_ID, imageId);
          } catch (err) {
            console.log("Could not delete image:", err);
          }
        }
      }

      // Delete thumbnail
      if (project.thumbnailId) {
        try {
          await storage.deleteFile(BUCKET_ID, project.thumbnailId);
        } catch (err) {
          console.log("Could not delete thumbnail:", err);
        }
      }

      // Delete document
      await databases.deleteDocument(DATABASE_ID, TABLES.PROJECTS, id);

      projects.value = projects.value.filter((p) => p.$id !== id);
      return true;
    } catch (err) {
      error.value = err.message;
      console.error("Error deleting project:", err);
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
    projects,
    currentProject,
    loading,
    error,
    fetchProjects,
    fetchProjectById,
    createProject,
    updateProject,
    deleteProject,
    getImageUrl,
  };
};
