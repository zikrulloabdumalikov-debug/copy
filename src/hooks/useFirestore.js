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

export const useFirestore = (collectionName) => {
  const [documents, setDocuments] = useState(null)
  const [error, setError] = useState(null)

  // Get all documents from collection
  const getAll = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, collectionName))
      return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }))
    } catch (err) {
      setError(err.message)
      return []
    }
  }

  // Get documents by query
  const getByQuery = async (fieldName, operator, value) => {
    try {
      const q = query(collection(db, collectionName), where(fieldName, operator, value))
      const querySnapshot = await getDocs(q)
      return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }))
    } catch (err) {
      setError(err.message)
      return []
    }
  }

  // Add document
  const addDocument = async (data) => {
    try {
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        createdAt: new Date(),
      })
      return { id: docRef.id, ...data }
    } catch (err) {
      setError(err.message)
      return null
    }
  }

  // Update document
  const updateDocument = async (docId, data) => {
    try {
      const docRef = doc(db, collectionName, docId)
      await updateDoc(docRef, {
        ...data,
        updatedAt: new Date(),
      })
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  // Delete document
  const deleteDocument = async (docId) => {
    try {
      await deleteDoc(doc(db, collectionName, docId))
      return true
    } catch (err) {
      setError(err.message)
      return false
    }
  }

  // Subscribe to real-time updates
  const subscribe = (callback, fieldName = null, operator = null, value = null) => {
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
      setError(err.message)
    })

    return unsubscribe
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

export default useFirestore
