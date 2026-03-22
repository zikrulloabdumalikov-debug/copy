import { useState, useEffect, useContext } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
} from 'firebase/auth'
import { auth } from '../config/firebase'

const useAuth = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  // Monitor auth state
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, currentUser => {
      setUser(currentUser)
      setLoading(false)
      setError(null)
    }, (err) => {
      console.log("[v0] Auth state change error:", err)
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  // Register
  const register = async (email, password) => {
    setError(null)
    setLoading(true)
    try {
      if (!auth) throw new Error('Firebase not initialized')
      const result = await createUserWithEmailAndPassword(auth, email, password)
      return result.user
    } catch (err) {
      const errorMsg = err.message || 'Registration failed'
      setError(errorMsg)
      return null
    } finally {
      setLoading(false)
    }
  }

  // Login
  const login = async (email, password) => {
    setError(null)
    setLoading(true)
    try {
      if (!auth) throw new Error('Firebase not initialized')
      const result = await signInWithEmailAndPassword(auth, email, password)
      return result.user
    } catch (err) {
      const errorMsg = err.message || 'Login failed'
      setError(errorMsg)
      return null
    } finally {
      setLoading(false)
    }
  }

  // Logout
  const logout = async () => {
    setError(null)
    setLoading(true)
    try {
      if (auth) {
        await signOut(auth)
      }
      setUser(null)
    } catch (err) {
      const errorMsg = err.message || 'Logout failed'
      setError(errorMsg)
    } finally {
      setLoading(false)
    }
  }

  return {
    user,
    loading,
    error,
    register,
    login,
    logout,
    isAuthenticated: !!user,
  }
}

export { useAuth }
export default useAuth
