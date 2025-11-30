# Admin Login Troubleshooting Guide

## What I Fixed

### 1. **Enhanced Error Logging** (`useAuth.js`)

- Added detailed console logs with `[AUTH]` prefix to track login flow
- Better error messages for different failure scenarios
- Logs show: session deletion, session creation, user fetching

### 2. **Improved Login Form** (`login.vue`)

- Better error display using error from auth composable
- Added debug information in help section
- Instructions for creating users in Appwrite

### 3. **Appwrite Configuration** (`appwrite.js`)

- Confirmed endpoint: `https://fra.cloud.appwrite.io/v1`
- Confirmed project ID: `692b5b7f00247b951cef`
- Added initialization logs

### 4. **Auth Middleware** (`admin.ts`)

- Fixed to prevent redirect loops
- Only redirects to login if not authenticated

---

## How to Test Login

### Step 1: Verify Appwrite Setup

1. Go to https://cloud.appwrite.io
2. Log in to your account
3. Open your project: `692b5b7f00247b951cef`
4. Go to **Auth** section

### Step 2: Create a Test User

If no users exist:

1. Click **Create User**
2. Enter email: `test@example.com`
3. Enter password: `TestPassword123!`
4. Save

### Step 3: Test Login in App

1. Open http://localhost:3000/admin/login
2. Enter the email and password from Step 2
3. Click "Sign In"

### Step 4: Check Console for Errors

1. Press **F12** to open DevTools
2. Go to **Console** tab
3. Look for messages starting with:
   - `[APPWRITE]` - Appwrite initialization
   - `[AUTH]` - Login flow
   - `[LOGIN PAGE]` - Form handling
4. Any errors will show red in console

---

## Common Issues & Solutions

### ❌ "Invalid credentials"

- User doesn't exist in Appwrite
- **Solution**: Create user in Appwrite Console

### ❌ "User not found"

- Email doesn't exist in Appwrite
- **Solution**: Check email spelling, create new user

### ❌ "Too many login attempts"

- Rate limited (429 error)
- **Solution**: Wait a minute, try again

### ❌ No error message, just blank

- Check browser console (F12) for errors
- Likely network or Appwrite connection issue
- **Solution**: Verify endpoint and project ID match Appwrite

### ❌ Redirects back to login immediately

- Session not being saved properly
- Auth state not persisting
- **Solution**: Check browser localStorage/sessionStorage in DevTools

---

## Browser DevTools Quick Checks

### Check Auth State

In Console tab, run:

```javascript
console.log(sessionStorage.getItem("auth_user"));
console.log(sessionStorage.getItem("session_id"));
```

### Check Network Requests

1. Go to **Network** tab
2. Try to login
3. Look for requests to `fra.cloud.appwrite.io`
4. Check the response status and body

### Monitor Console

Look for `[AUTH]` prefixed messages showing the exact step that fails

---

## If Still Not Working

1. **Take a screenshot** of the error message
2. **Open DevTools Console** (F12 → Console)
3. **Attempt login** and screenshot the logs
4. Share the `[AUTH]` and `[LOGIN PAGE]` messages
5. Share any red error messages

---

## File Changes Made

- `app/composables/useAuth.js` - Added detailed logging
- `app/pages/admin/login.vue` - Better error handling and debug info
- `app/utils/appwrite.js` - Added initialization logs
- `app/middleware/admin.ts` - Fixed redirect logic
