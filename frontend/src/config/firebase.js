import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA5vBfFfHo_G3OL6rLx771-psr2GUfqbPk",
  authDomain: "lostandfoundapp-10853.firebaseapp.com",
  projectId: "lostandfoundapp-10853",
  storageBucket: "lostandfoundapp-10853.firebasestorage.app",
  messagingSenderId: "249024642695",
  appId: "1:249024642695:web:ee5977224bd6c71c60c222"
}

// Initialize Firebase - check if already initialized
let app
let auth
let db

try {
  // Check if Firebase app is already initialized
  const apps = getApps()
  if (apps.length === 0) {
    app = initializeApp(firebaseConfig)
    console.log('Firebase initialized successfully')
  } else {
    app = apps[0]
    console.log('Using existing Firebase app instance')
  }
  
  auth = getAuth(app)
  db = getFirestore(app)
  console.log('Firebase Auth and Firestore initialized')
} catch (error) {
  console.error('Firebase initialization error:', error)
  console.error('Error code:', error.code)
  console.error('Error message:', error.message)
  
  // Check for specific API key errors
  if (error.code === 'auth/api-key-not-valid' || error.message?.includes('api-key-not-valid')) {
    console.error(`
      ⚠️  API Key Error Detected!
      
      Please verify:
      1. Go to Firebase Console: https://console.firebase.google.com/
      2. Select project: lostandfoundapp-10853
      3. Go to Project Settings > General tab
      4. Find "Web API Key" in "Your apps" section
      5. Verify the API key matches: ${firebaseConfig.apiKey}
      
      If API key restrictions exist:
      1. Go to Google Cloud Console
      2. Navigate to APIs & Services > Credentials
      3. Find your API key and ensure:
         - No HTTP referrer restrictions blocking localhost
         - Firebase APIs are enabled
         - Or remove restrictions temporarily for development
    `)
  }
  
  // Create fallback objects to prevent app crash
  auth = null
  db = null
}

// Initialize Firebase services
export { auth, db }
export default app
