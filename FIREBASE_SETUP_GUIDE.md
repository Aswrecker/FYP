# Firebase API Key Error Fix Guide

If you're getting the error: `Firebase: Error (auth/api-key-not-valid.-please-pass-a-valid-api-key.)`

## Solution Steps:

### Step 1: Verify API Key in Firebase Console

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select your project: **lostandfoundapp-10853**
3. Click the gear icon ⚙️ next to "Project Overview"
4. Select **"Project settings"**
5. Go to the **"General"** tab
6. Scroll down to **"Your apps"** section
7. Find your web app and click on it (or add a new web app if needed)
8. **Copy the API key** from the config shown there

### Step 2: Check API Key Restrictions

The API key might have restrictions blocking localhost:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select project: **lostandfoundapp-10853
3. Navigate to **APIs & Services** > **Credentials**
4. Find your API key (starts with `AIzaSy...`)
5. Click on it to edit
6. Check **"API restrictions"**:
   - If "Don't restrict key" is selected → This should work
   - If "Restrict key" is selected → Make sure Firebase APIs are enabled
7. Check **"Application restrictions"**:
   - If you have HTTP referrer restrictions, add:
     - `http://localhost:3000/*`
     - `http://localhost:5173/*` (Vite default)
     - `http://127.0.0.1:3000/*`
     - Or temporarily set to "None" for development

### Step 3: Enable Required APIs

Make sure these APIs are enabled:

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Select your project
3. Go to **APIs & Services** > **Library**
4. Search and enable:
   - **Firebase Authentication API**
   - **Cloud Firestore API**
   - **Identity Toolkit API**

### Step 4: Verify Firebase Services

In Firebase Console:

1. **Enable Authentication:**
   - Go to **Authentication** > **Sign-in method**
   - Enable **Email/Password**
   - Enable **Google**

2. **Enable Firestore:**
   - Go to **Firestore Database**
   - Click **"Create database"** if not created
   - Choose **"Start in test mode"** for development

### Step 5: Update Your Config (if needed)

If you found a different API key in Step 1, update `frontend/src/config/firebase.js`:

```javascript
const firebaseConfig = {
  apiKey: "YOUR_NEW_API_KEY_HERE",
  // ... rest of config
}
```

### Step 6: Restart Dev Server

After making changes:

```bash
# Stop the server (Ctrl+C)
cd frontend
npm run dev
```

### Quick Fix: Remove Restrictions (Development Only)

For development, you can temporarily remove all API key restrictions:

1. Google Cloud Console > APIs & Services > Credentials
2. Click your API key
3. Under "Application restrictions" → Select **"None"**
4. Under "API restrictions" → Select **"Don't restrict key"**
5. Save
6. Wait 1-2 minutes for changes to propagate
7. Restart your dev server

**⚠️ Important:** Remember to add proper restrictions before deploying to production!

## Still Having Issues?

1. Check browser console (F12) for detailed error messages
2. Verify you're using the correct project ID
3. Make sure you're logged into the correct Google account in Firebase Console
4. Try creating a new web app in Firebase Console and using that config




