# Migration Guide: Old Appwrite Setup → Central Plugin

This guide helps you migrate from the old Appwrite setup to the new centralized plugin system.

## What Changed

### Old Setup

- ❌ Hardcoded Appwrite credentials in `app/utils/appwrite.js`
- ❌ Separate client plugin in `app/plugins/appwrite.client.ts`
- ❌ No environment variable support
- ❌ Manual service initialization everywhere

### New Setup

- ✅ All config from environment variables
- ✅ Single centralized plugin in `app/plugins/appwrite.ts`
- ✅ Built-in helper functions for common operations
- ✅ Type-safe composable for easy access
- ✅ Organized helper modules

## Migration Steps

### Step 1: Remove Old Files

Delete these files (they're no longer needed):

```
app/utils/appwrite.js (old hardcoded version)
app/plugins/appwrite.client.ts (old client plugin)
```

**Keep these updated versions:**

- `app/plugins/appwrite.ts` (new centralized plugin)
- `app/utils/appwriteHelpers.ts` (new helper functions)

### Step 2: Update Environment Variables

**Old setup** (hardcoded in `appwrite.js`):

```javascript
client.setEndpoint("https://fra.cloud.appwrite.io/v1");
client.setProject("692b5b7f00247b951cef");
```

**New setup** - Create `.env.local`:

```env
NUXT_PUBLIC_APPWRITE_ENDPOINT=https://fra.cloud.appwrite.io/v1
NUXT_PUBLIC_APPWRITE_PROJECT_ID=692b5b7f00247b951cef
NUXT_PUBLIC_APPWRITE_DATABASE_ID=692b5be7000b84248b14
NUXT_PUBLIC_APPWRITE_BLOG_COLLECTION_ID=blog_posts
NUXT_PUBLIC_APPWRITE_PROJECTS_COLLECTION_ID=projects
NUXT_PUBLIC_APPWRITE_PROFILES_COLLECTION_ID=profile
NUXT_PUBLIC_APPWRITE_BUCKET_ID=692b5c28001a8ac74c8f
```

### Step 3: Update Component Usage

#### Old Way (Direct Import)

```vue
<script setup>
import { databases, account } from '~/utils/appwrite';

const data = await databases.listDocuments(...);
</script>
```

#### New Way (Using Composable)

```vue
<script setup>
const { blog, projects, auth, appwrite } = useAppwrite();

// Using helpers
const posts = await blog.fetchAll(appwrite);

// Or raw access
const data = await appwrite.databases.listDocuments(...);
</script>
```

### Step 4: Update All Pages/Components

Find all files using old import:

```bash
grep -r "from '~/utils/appwrite'" --include="*.vue" --include="*.ts" --include="*.js"
```

Replace with `useAppwrite()` composable.

#### Example Migrations

**Old Blog Page:**

```vue
<script setup>
import { databases, DATABASE_ID, TABLES } from "~/utils/appwrite";

const posts = ref([]);

onMounted(async () => {
  const response = await databases.listDocuments(DATABASE_ID, TABLES.PROFILES);
  posts.value = response.documents;
});
</script>
```

**New Blog Page:**

```vue
<script setup>
const { blog, appwrite } = useAppwrite();

const posts = ref([]);

onMounted(async () => {
  posts.value = await blog.fetchAll(appwrite);
});
</script>
```

**Old Blog Post Fetch:**

```typescript
import { databases, DATABASE_ID, TABLES } from "~/utils/appwrite";

const response = await databases.listDocuments(DATABASE_ID, "blog_posts", [
  Query.equal("slug", slug),
]);
const post = response.documents[0];
```

**New Blog Post Fetch:**

```typescript
const { blog, appwrite } = useAppwrite();

const post = await blog.fetchBySlug(appwrite, slug);
```

**Old Project Upload:**

```typescript
import { storage, BUCKET_ID, ID } from "~/utils/appwrite";

const response = await storage.createFile(BUCKET_ID, ID.unique(), file);
```

**New Project Upload:**

```typescript
const { storage, appwrite } = useAppwrite();

const response = await storage.upload(appwrite, file);
```

**Old Authentication:**

```typescript
import { account } from "~/utils/appwrite";

const user = await account.get();
const session = await account.createEmailPasswordSession(email, password);
```

**New Authentication:**

```typescript
const { auth, appwrite } = useAppwrite();

const user = await auth.getCurrentUser(appwrite);
const session = await auth.loginWithEmail(appwrite, email, password);
```

### Step 5: Update Custom Composables

If you have custom composables using old imports:

**Old `composables/useBlogPosts.js`:**

```javascript
import { databases, DATABASE_ID } from "~/utils/appwrite";

export const useBlogPosts = () => {
  const posts = ref([]);

  const fetch = async () => {
    const response = await databases.listDocuments(DATABASE_ID, "blog_posts");
    posts.value = response.documents;
  };

  return { posts, fetch };
};
```

**New `composables/useBlogPosts.ts`:**

```typescript
export const useBlogPosts = () => {
  const { blog, appwrite } = useAppwrite();
  const posts = ref([]);

  const fetch = async () => {
    posts.value = await blog.fetchAll(appwrite);
  };

  return { posts, fetch };
};
```

### Step 6: Verify Configuration

Restart the dev server after updating `.env`:

```bash
npm run dev
```

You should see in console:

```
[APPWRITE] Plugin initialized successfully
[APPWRITE] Endpoint: https://fra.cloud.appwrite.io/v1
[APPWRITE] Project ID: 692b5b7f00247b951cef
```

## Checklist

- [ ] Created `.env.local` with all variables
- [ ] Updated `nuxt.config.ts` (should already be done)
- [ ] Created new `app/plugins/appwrite.ts` (should already be done)
- [ ] Created `app/utils/appwriteHelpers.ts` (should already be done)
- [ ] Created `app/composables/useAppwrite.ts` (should already be done)
- [ ] Removed old `app/utils/appwrite.js`
- [ ] Removed old `app/plugins/appwrite.client.ts`
- [ ] Updated all component imports from `~/utils/appwrite` to use `useAppwrite()`
- [ ] Updated all composables to use new helpers
- [ ] Tested all pages load correctly
- [ ] Tested all CRUD operations work

## Common Issues

### "Appwrite plugin not initialized"

- Ensure `app/plugins/appwrite.ts` exists
- Check plugin is being loaded (Nuxt auto-loads plugins)

### Environment variables not loaded

- Check `.env.local` file exists in project root (not in `app/` folder)
- Restart dev server after adding env vars
- Use correct variable names (must start with `NUXT_PUBLIC_`)

### "Cannot find module '~/utils/appwrite'"

- This is expected! Remove those imports and use `useAppwrite()` instead

### Collections/buckets not found

- Verify collection/bucket IDs in `.env.local` match Appwrite console exactly
- Check for typos in environment variable names

## Benefits of New Setup

1. **Centralized Configuration** - All settings in one place
2. **Environment Management** - Easy deployment to different environments
3. **Type Safety** - TypeScript support for all operations
4. **Helper Functions** - Pre-built functions for common operations
5. **Security** - API keys controlled via environment, not in code
6. **Maintainability** - Single source of truth for Appwrite config
7. **Scalability** - Easy to add new collections/buckets

## Rollback

If you need to rollback to old setup:

1. Restore `app/utils/appwrite.js` from git history
2. Restore `app/plugins/appwrite.client.ts` from git history
3. Remove `.env.local` and new files

But we recommend staying with the new setup!

## Need Help?

Refer to:

- `APPWRITE_QUICK_REFERENCE.md` - Quick reference
- `APPWRITE_PLUGIN_GUIDE.md` - Complete guide
- `app/plugins/appwrite.ts` - Plugin source code
- `app/utils/appwriteHelpers.ts` - Helper implementations
