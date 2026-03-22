import { useState, useEffect } from 'react'
import {
  collection,
  query,
  where,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  onSnapshot,
} from 'firebase/firestore'
import { db } from '../config/firebase'

const useFirestore = (collectionName) => {
  const [documents, setDocuments] = useState(null)
  const [error, setError] = useState(null)

  // Get all documents from collection
  const getAll = async () => {
    try {
      if (!db) {
        console.log('[v0] Firestore not initialized')
        return []
      }
      const querySnapshot = await getDocs(collection(db, collectionName))
      return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }))
    } catch (err) {
      console.log('[v0] Error in getAll:', err)
      setError(err.message)
      return []
    }
  }

  // Get documents by query
  const getByQuery = async (fieldName, operator, value) => {
    try {
      if (!db) return []
      const q = query(collection(db, collectionName), where(fieldName, operator, value))
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }))
    } catch (err) {
      console.log('[v0] Error in getByQuery:', err)
      setError(err.message)
      return []
    }
  }

  // Add document
  const addDocument = async (data) => {
    try {
      if (!db) {
        console.log('[v0] Firestore not initialized for addDocument')
        return { id: Math.random().toString(36).substr(2, 9), ...data, createdAt: new Date() }
      }
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        createdAt: new Date(),
      })
      return { id: docRef.id, ...data }
    } catch (err) {
      console.log('[v0] Error in addDocument:', err)
      setError(err.message)
      return { id: Math.random().toString(36).substr(2, 9), ...data, createdAt: new Date() }
    }
  }

  // Update document
  const updateDocument = async (docId, data) => {
    try {
      if (!db) return true
      const docRef = doc(db, collectionName, docId)
      await updateDoc(docRef, {
        ...data,
        updatedAt: new Date(),
      })
      return true
    } catch (err) {
      console.log('[v0] Error in updateDocument:', err)
      setError(err.message)
      return false
    }
  }

  // Delete document
  const deleteDocument = async (docId) => {
    try {
      if (!db) return true
      await deleteDoc(doc(db, collectionName, docId))
      return true
    } catch (err) {
      console.log('[v0] Error in deleteDocument:', err)
      setError(err.message)
      return false
    }
  }

  // Subscribe to real-time updates
  const subscribe = (callback, fieldName = null, operator = null, value = null) => {
    if (!db) {
      console.log('[v0] Firestore not available for subscribe')
      callback([])
      return () => {}
    }

    try {
      let q
      if (fieldName) {
        q = query(collection(db, collectionName), where(fieldName, operator, value))
      } else {
        q = collection(db, collectionName)
      }

      const unsubscribe = onSnapshot(q, snapshot => {
        const docs = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }))
        setDocuments(docs)
        callback(docs)
      }, err => {
        console.log('[v0] Error in subscribe:', err)
        setError(err.message)
      })

      return unsubscribe
    } catch (err) {
      console.log('[v0] Error setting up subscription:', err)
      return () => {}
    }
  }

  return {
    documents,
    error,
    getAll,
    getByQuery,
    addDocument,
    updateDocument,
    deleteDocument,
    subscribe,
  }
}

export { useFirestore }
export default useFirestore
