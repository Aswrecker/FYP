import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import admin from 'firebase-admin'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())

// Initialize Firebase Admin
if (admin.apps.length === 0) {
  const serviceAccount = process.env.FIREBASE_SERVICE_ACCOUNT_KEY
    ? JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY)
    : null

  if (serviceAccount) {
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount)
    })
  } else {
    console.warn('Firebase Admin not initialized - Service Account key not provided')
  }
}

const db = admin.firestore()

// Health check route
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' })
})

// Example route for posts (you can expand this)
app.get('/api/posts', async (req, res) => {
  try {
    const postsRef = db.collection('posts')
    const snapshot = await postsRef.orderBy('createdAt', 'desc').get()
    const posts = []
    
    snapshot.forEach(doc => {
      posts.push({
        id: doc.id,
        ...doc.data()
      })
    })
    
    res.json(posts)
  } catch (error) {
    console.error('Error fetching posts:', error)
    res.status(500).json({ error: 'Failed to fetch posts' })
  }
})

// Example route to create a post
app.post('/api/posts', async (req, res) => {
  try {
    const { title, content, userId } = req.body
    
    if (!title || !content || !userId) {
      return res.status(400).json({ error: 'Missing required fields' })
    }

    const newPost = {
      title,
      content,
      userId,
      createdAt: admin.firestore.FieldValue.serverTimestamp(),
      updatedAt: admin.firestore.FieldValue.serverTimestamp()
    }

    const docRef = await db.collection('posts').add(newPost)
    res.json({ id: docRef.id, ...newPost })
  } catch (error) {
    console.error('Error creating post:', error)
    res.status(500).json({ error: 'Failed to create post' })
  }
})

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
})

