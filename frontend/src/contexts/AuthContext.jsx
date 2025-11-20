import { createContext, useContext, useEffect, useState } from 'react'
import { 
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut
} from 'firebase/auth'
import { auth } from '../config/firebase'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!auth) {
      setLoading(false)
      return
    }
    
    try {
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        setCurrentUser(user)
        setLoading(false)
      })

      return unsubscribe
    } catch (error) {
      console.error('Auth state error:', error)
      setLoading(false)
    }
  }, [])

  // Email/Password Sign Up
  const signup = (email, password) => {
    if (!auth) {
      return Promise.reject(new Error('Firebase is not initialized. Please configure your Firebase credentials.'))
    }
    return createUserWithEmailAndPassword(auth, email, password)
  }

  // Email/Password Login
  const login = (email, password) => {
    if (!auth) {
      return Promise.reject(new Error('Firebase is not initialized. Please configure your Firebase credentials.'))
    }
    return signInWithEmailAndPassword(auth, email, password)
  }

  // Google Sign In
  const signInWithGoogle = () => {
    if (!auth) {
      return Promise.reject(new Error('Firebase is not initialized. Please configure your Firebase credentials.'))
    }
    const provider = new GoogleAuthProvider()
    return signInWithPopup(auth, provider)
  }

  // Sign Out
  const logout = () => {
    if (!auth) {
      return Promise.reject(new Error('Firebase is not initialized.'))
    }
    return signOut(auth)
  }

  const value = {
    currentUser,
    signup,
    login,
    signInWithGoogle,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

