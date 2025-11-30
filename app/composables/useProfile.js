import { ref } from "vue";
import {
  account,
  databases,
  storage,
  DATABASE_ID,
  TABLES,
  BUCKET_ID,
  ID,
  Query,
} from "~/utils/appwrite";

export const useProfile = () => {
  const profile = ref({
    $id: null,
    name: "",
    bio: "",
    image: null,
  });
  const loading = ref(false);
  const error = ref(null);

  // Fetch profile from database
  const fetchProfile = async (userId = null) => {
    loading.value = true;
    error.value = null;

    try {
      // Fetch profile document from database
      const response = await databases.listDocuments(
        DATABASE_ID,
        TABLES.PROFILES,
        [Query.limit(1)]
      );

      if (response.documents.length > 0) {
        const profileDoc = response.documents[0];
        profile.value = profileDoc;

        // Get image URL if it exists
        if (profileDoc.image) {
          try {
            const fileUrl = storage.getFileView(BUCKET_ID, profileDoc.image);
            profile.value.image = fileUrl.toString();
          } catch (err) {
            console.warn("Could not fetch profile image:", err);
          }
        }
      } else {
        // If no profile exists, create default one with user info
        const newProfile = {
          name: user.name || "",
          bio: "",
          image: null,
        };
        await createProfile(newProfile);
      }

      return profile.value;
    } catch (dbErr) {
      console.error("Error fetching profile from database:", dbErr);
      // Return a basic profile if database access fails
      profile.value = {
        $id: null,
        name: user?.name || "User",
        bio: "",
        image: null,
      };
      return profile.value;
    } finally {
      loading.value = false;
    }
  };

  // Create new profile
  // const createProfile = async (profileData) => {
  //   loading.value = true;
  //   error.value = null;
  //   try {
  //     const user = await account.get();

  //     const newProfile = await databases.createDocument(
  //       DATABASE_ID,
  //       TABLES.PROFILES,
  //       ID.unique(),
  //       {
  //         name: profileData.name || user.name || "",
  //         bio: profileData.bio || "",
  //         image: profileData.image || null,
  //       }
  //     );

  //     profile.value = newProfile;
  //     return newProfile;
  //   } catch (err) {
  //     error.value = err.message;
  //     console.error("Error creating profile:", err);
  //     throw err;
  //   } finally {
  //     loading.value = false;
  //   }
  // };

  // Update profile
  const updateProfile = async (updates) => {
    loading.value = true;
    error.value = null;
    try {
      if (!profile.value.$id) {
        throw new Error("Profile not found. Create profile first.");
      }

      const updatedProfile = await databases.updateDocument(
        DATABASE_ID,
        TABLES.PROFILES,
        profile.value.$id,
        updates
      );

      profile.value = { ...profile.value, ...updatedProfile };
      return updatedProfile;
    } catch (err) {
      error.value = err.message;
      console.error("Error updating profile:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Update profile image
  const updateProfileImage = async (file) => {
    loading.value = true;
    error.value = null;
    try {
      if (!profile.value.$id) {
        throw new Error("Profile not found. Create profile first.");
      }

      // Delete old image if exists
      if (profile.value.image && !profile.value.image.startsWith("http")) {
        try {
          await storage.deleteFile(BUCKET_ID, profile.value.image);
        } catch (err) {
          console.warn("Could not delete old profile image:", err);
        }
      }

      // Upload new image
      const uploadedFile = await storage.createFile(
        BUCKET_ID,
        ID.unique(),
        file
      );

      // Update profile with new file ID
      const updatedProfile = await databases.updateDocument(
        DATABASE_ID,
        TABLES.PROFILES,
        profile.value.$id,
        {
          image: uploadedFile.$id,
        }
      );

      // Get file view URL
      const fileUrl = storage.getFileView(BUCKET_ID, uploadedFile.$id);
      profile.value = { ...updatedProfile, image: fileUrl.toString() };

      return profile.value;
    } catch (err) {
      error.value = err.message;
      console.error("Error updating profile image:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // Update profile name
  const updateProfileName = async (newName) => {
    return updateProfile({ name: newName });
  };

  // Update profile bio
  const updateProfileBio = async (newBio) => {
    return updateProfile({ bio: newBio });
  };

  return {
    profile,
    loading,
    error,
    fetchProfile,
    // createProfile,
    updateProfile,
    updateProfileImage,
    updateProfileName,
    updateProfileBio,
  };
};
