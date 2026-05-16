import React, { createContext, useContext, useReducer, useEffect, useCallback } from 'react'
import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase'

//Context
const AdsContext = createContext(null)

//Reducer
const initialState = {
  ads: [],          
  myAds: [],        
  loading: false,
  error: null,
}

function adsReducer(state, action) {
  switch (action.type) {
    case 'SET_ADS':
      return { ...state, ads: action.payload, loading: false }
    case 'SET_MY_ADS':
      return { ...state, myAds: action.payload, loading: false }
    case 'ADD_AD':
      return { ...state, ads: [action.payload, ...state.ads], myAds: [action.payload, ...state.myAds] }
    case 'UPDATE_AD':
      return {
        ...state,
        ads: state.ads.map(ad =>
          ad.id === action.payload.id ? { ...ad, ...action.payload.updates } : ad
        ),
        myAds: state.myAds.map(ad =>
          ad.id === action.payload.id ? { ...ad, ...action.payload.updates } : ad
        ),
      }
    case 'DELETE_AD':
      return {
        ...state,
        ads: state.ads.filter(ad => ad.id !== action.payload),
        myAds: state.myAds.filter(ad => ad.id !== action.payload),
      }
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload, loading: false }
    default:
      return state
  }
}

//provider
export function AdsProvider({ children }) {
  const [state, dispatch] = useReducer(adsReducer, initialState)

  //fetch all ads from FireStore
  const fetchAds = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const q = query(collection(db, 'ads'), orderBy('createdAt', 'desc'))
      const snapshot = await getDocs(q)
      const ads = snapshot.docs.map(d => ({
        id: d.id,
        ...d.data(),
        createdAt: d.data().createdAt?.toDate?.()?.toLocaleDateString('en-IN') || 'Today',
      }))
      dispatch({ type: 'SET_ADS', payload: ads })
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load ads.' })
    }
  }, [])

  //fetch only the logged-in user's ads
  const fetchMyAds = useCallback(async (userId) => {
    if (!userId) return
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const q = query(
        collection(db, 'ads'),
        where('userId', '==', userId)
      )
      const snapshot = await getDocs(q)
      const ads = snapshot.docs
        .map(d => ({
          id: d.id,
          ...d.data(),
          _ts: d.data().createdAt?.toDate?.()?.getTime() || 0,
          createdAt: d.data().createdAt?.toDate?.()?.toLocaleDateString('en-IN') || 'Today',
        }))
        .sort((a, b) => b._ts - a._ts)
      dispatch({ type: 'SET_MY_ADS', payload: ads })
    } catch (err) {
      console.error('fetchMyAds error:', err)
      dispatch({ type: 'SET_ERROR', payload: 'Failed to load your ads.' })
    }
  }, [])

  //post a new ad to FireStore
  const postAd = async (adData) => {
    dispatch({ type: 'SET_LOADING', payload: true })
    try {
      const docRef = await addDoc(collection(db, 'ads'), {
        ...adData,
        createdAt: serverTimestamp(),
      })
      const newAd = {
        id: docRef.id,
        ...adData,
        createdAt: new Date().toLocaleDateString('en-IN'),
      }
      dispatch({ type: 'ADD_AD', payload: newAd })
      return { success: true, id: docRef.id }
    } catch (err) {
      dispatch({ type: 'SET_ERROR', payload: 'Failed to post ad.' })
      return { success: false }
    }
  }

  //update an existing ad — only saves the changed fields to FireStore,
  const updateAd = async (adId, updates) => {
    try {
      await updateDoc(doc(db, 'ads', adId), updates)
      dispatch({ type: 'UPDATE_AD', payload: { id: adId, updates } })
      return { success: true }
    } catch (err) {
      return { success: false }
    }
  }

  //delete an ad
  const deleteAd = async (adId) => {
    try {
      await deleteDoc(doc(db, 'ads', adId))
      dispatch({ type: 'DELETE_AD', payload: adId })
      return { success: true }
    } catch (err) {
      return { success: false }
    }
  }

  //load all ads on mount
  useEffect(() => {
    fetchAds()
  }, [fetchAds])

  const value = {
    ads: state.ads,
    myAds: state.myAds,
    loading: state.loading,
    error: state.error,
    fetchAds,
    fetchMyAds,
    postAd,
    updateAd,
    deleteAd,
  }

  return <AdsContext.Provider value={value}>{children}</AdsContext.Provider>
}

//custom hook
export function useAds() {
  const context = useContext(AdsContext)
  if (!context) throw new Error('useAds must be used inside AdsProvider')
  return context
}




