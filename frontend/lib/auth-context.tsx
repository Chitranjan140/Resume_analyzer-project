'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { 
  User,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  onAuthStateChanged,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  setPersistence,
  browserLocalPersistence
} from 'firebase/auth'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'
import { auth, db, googleProvider, firebaseInitialized } from './firebase'
import toast from 'react-hot-toast'

interface UserProfile {
  uid: string
  email: string
  displayName: string
  photoURL?: string
  provider: string
  createdAt: string
  lastLoginAt: string
}

interface AuthContextType {
  user: User | null
  userProfile: UserProfile | null
  loading: boolean
  signIn: (email: string, password: string, remember?: boolean) => Promise<boolean>
  signUp: (email: string, password: string, name: string, remember?: boolean) => Promise<boolean>
  signInWithGoogle: () => Promise<void>
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null)
  const [loading, setLoading] = useState(true)

  const createOrUpdateUserProfile = async (user: User, provider: string) => {
    try {
      if (!db) throw new Error('Firestore not available')
      
      const userRef = doc(db, 'users', user.uid)
      const userDoc = await getDoc(userRef)
      
      const profileData: UserProfile = {
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || localStorage.getItem('userName') || '',
        photoURL: user.photoURL || '',
        provider,
        createdAt: userDoc.exists() ? userDoc.data().createdAt : new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      }

      if (userDoc.exists()) {
        await updateDoc(userRef, {
          lastLoginAt: profileData.lastLoginAt,
          displayName: profileData.displayName,
          photoURL: profileData.photoURL
        })
      } else {
        await setDoc(userRef, profileData)
      }

      setUserProfile(profileData)
      localStorage.setItem('userName', profileData.displayName)
    } catch (error) {
      console.warn('Firestore error, using local profile:', error)
      const mockProfile: UserProfile = {
        uid: user.uid,
        email: user.email || '',
        displayName: user.displayName || localStorage.getItem('userName') || '',
        photoURL: user.photoURL || '',
        provider,
        createdAt: new Date().toISOString(),
        lastLoginAt: new Date().toISOString()
      }
      setUserProfile(mockProfile)
      localStorage.setItem('userName', mockProfile.displayName)
    }
  }

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    let mounted = true
    let restoreTimer: any = null

    const initAuth = async () => {
      try {
        if (auth && firebaseInitialized.value) {
          unsubscribe = onAuthStateChanged(auth, async (user) => {
            if (!mounted) return

            // If we got a real user, proceed normally
            if (user) {
              // Clear any pending restore timer
              if (restoreTimer) {
                clearTimeout(restoreTimer)
                restoreTimer = null
              }

              setUser(user)
              const provider = user.providerData[0]?.providerId === 'google.com' ? 'google' : 'email'
              await createOrUpdateUserProfile(user, provider)
              setLoading(false)
              return
            }

            // No user currently. If a remembered session exists, wait briefly for auth to restore
            const rememberUser = typeof window !== 'undefined' ? localStorage.getItem('rememberUser') : null
            if (rememberUser === 'true') {
              // Give Firebase a short window to restore persistence
              restoreTimer = setTimeout(async () => {
                if (!mounted) return
                if (auth.currentUser) {
                  const restored = auth.currentUser
                  setUser(restored)
                  const provider = restored.providerData[0]?.providerId === 'google.com' ? 'google' : 'email'
                  await createOrUpdateUserProfile(restored, provider)
                } else {
                  setUser(null)
                  setUserProfile(null)
                }
                setLoading(false)
                restoreTimer = null
              }, 1500)
            } else {
              setUser(null)
              setUserProfile(null)
              setLoading(false)
            }
          })
        } else {
          throw new Error('Firebase not configured')
        }
      } catch (error) {
        console.warn('Firebase not configured, using mock auth')
        
        // Check for existing session
        const userEmail = localStorage.getItem('userEmail')
        const userName = localStorage.getItem('userName')
        const rememberUser = localStorage.getItem('rememberUser')
        
        if (rememberUser === 'true' && userEmail && mounted) {
          const mockUser = {
            uid: 'mock-user',
            email: userEmail,
            displayName: userName || 'User',
            photoURL: '',
            providerData: [{ providerId: 'email' }]
          } as User
          
          setUser(mockUser)
          setUserProfile({
            uid: 'mock-user',
            email: userEmail,
            displayName: userName || 'User',
            photoURL: '',
            provider: 'email',
            createdAt: new Date().toISOString(),
            lastLoginAt: new Date().toISOString()
          })
        }
        
        if (mounted) {
          setLoading(false)
        }
      }
    }

    initAuth()

    return () => {
      mounted = false
      if (unsubscribe) {
        unsubscribe()
      }
      if (restoreTimer) {
        clearTimeout(restoreTimer)
        restoreTimer = null
      }
    }
  }, [])

  const signIn = async (email: string, password: string, remember: boolean = false): Promise<boolean> => {
    // Basic validation
    if (!email || !password) {
      toast.error('Please enter both email and password')
      return false
    }

    // If Firebase is configured, use it and surface explicit errors
    if (auth && firebaseInitialized.value) {
      try {
        // Set persistence before signing in
        if (remember) {
          await setPersistence(auth, browserLocalPersistence)
        }
        
        const result = await signInWithEmailAndPassword(auth, email, password)
        await createOrUpdateUserProfile(result.user, 'email')
        
        // Persist basic session info if user asked to be remembered
        if (remember) {
          localStorage.setItem('userEmail', email)
          localStorage.setItem('userName', result.user.displayName || '')
          localStorage.setItem('rememberUser', 'true')
        }
        toast.success('Login successful!')
        return true
      } catch (error: any) {
        const errorCode = error?.code
        const errorMessage = error?.message || 'Failed to sign in'
        
        console.error('Firebase auth error:', errorCode, errorMessage)
        
        // Handle specific Firebase auth errors
        if (errorCode === 'auth/user-not-found') {
          toast.error('User not found. Please sign up first.')
        } else if (errorCode === 'auth/wrong-password') {
          toast.error('Incorrect password. Please try again.')
        } else if (errorCode === 'auth/invalid-email') {
          toast.error('Invalid email address.')
        } else if (errorCode === 'auth/user-disabled') {
          toast.error('This account has been disabled.')
        } else if (errorCode === 'auth/network-request-failed') {
          toast.error('Network error. Please check your internet connection.')
          console.error('Firebase network error:', errorMessage)
        } else if (errorCode === 'auth/too-many-requests') {
          toast.error('Too many login attempts. Please try again later.')
        } else if (errorCode === 'auth/invalid-credential') {
          toast.error('Invalid email or password. Please check your credentials.')
        } else {
          // Fallback to mock auth for development
          console.warn('Firebase auth failed, using mock authentication')
          return await mockSignIn(email, password, remember)
        }
        return false
      }
    }

    // Mock authentication fallback
    return await mockSignIn(email, password, remember)
  }

  const mockSignIn = async (email: string, password: string, remember: boolean): Promise<boolean> => {
    // Mock authentication - accepts any email/password for development
    const mockUser = {
      uid: 'mock-user-' + Date.now(),
      email: email,
      displayName: localStorage.getItem('userName') || email.split('@')[0],
      photoURL: '',
      providerData: [{ providerId: 'email' }]
    } as User

    const mockProfile = {
      uid: mockUser.uid,
      email: email,
      displayName: mockUser.displayName,
      photoURL: '',
      provider: 'email',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    }

    setUser(mockUser)
    setUserProfile(mockProfile)
    localStorage.setItem('userEmail', email)
    localStorage.setItem('userName', mockUser.displayName)
    localStorage.setItem('rememberUser', remember ? 'true' : 'false')
    toast.success('Login successful! (Development Mode)')
    return true
  }

  const signUp = async (email: string, password: string, name: string, remember: boolean = false): Promise<boolean> => {
    // Basic validation
    if (!email || !password || !name.trim()) {
      toast.error('Please fill in all required fields')
      return false
    }

    if (password.length < 6) {
      toast.error('Password must be at least 6 characters long')
      return false
    }

    // If Firebase is configured, use it and surface explicit errors
    if (auth && firebaseInitialized.value) {
      try {
        // Set persistence before creating user
        if (remember) {
          await setPersistence(auth, browserLocalPersistence)
        }
        const result = await createUserWithEmailAndPassword(auth, email, password)
        await updateProfile(result.user, { displayName: name })
        localStorage.setItem('userName', name)
        if (remember) {
          localStorage.setItem('userEmail', email)
          localStorage.setItem('rememberUser', 'true')
        }
        await createOrUpdateUserProfile(result.user, 'email')
        toast.success('Account created successfully!')
        return true
      } catch (error: any) {
        const errorCode = error?.code
        const errorMessage = error?.message || 'Failed to create account'
        
        console.error('Firebase signup error:', errorCode, errorMessage)
        
        if (errorCode === 'auth/email-already-in-use') {
          toast.error('An account with this email already exists. Please log in.')
        } else if (errorCode === 'auth/weak-password') {
          toast.error('Password is too weak. Please choose a stronger password.')
        } else if (errorCode === 'auth/invalid-email') {
          toast.error('Invalid email address.')
        } else if (errorCode === 'auth/network-request-failed') {
          toast.error('Network error. Please check your internet connection.')
          console.error('Firebase network error:', errorMessage)
        } else if (errorCode === 'auth/operation-not-allowed') {
          toast.error('Account creation is not enabled.')
        } else {
          // Fallback to mock auth for development
          console.warn('Firebase signup failed, using mock authentication')
          return await mockSignUp(email, password, name, remember)
        }
        return false
      }
    }

    // Mock authentication fallback
    return await mockSignUp(email, password, name, remember)
  }

  const mockSignUp = async (email: string, password: string, name: string, remember: boolean): Promise<boolean> => {
    // Mock authentication - accepts any valid input for development
    const mockUser = {
      uid: 'mock-user-' + Date.now(),
      email: email,
      displayName: name,
      photoURL: '',
      providerData: [{ providerId: 'email' }]
    } as User

    const mockProfile = {
      uid: mockUser.uid,
      email: email,
      displayName: name,
      photoURL: '',
      provider: 'email',
      createdAt: new Date().toISOString(),
      lastLoginAt: new Date().toISOString()
    }

    setUser(mockUser)
    setUserProfile(mockProfile)
    localStorage.setItem('userName', name)
    localStorage.setItem('userEmail', email)
    localStorage.setItem('rememberUser', remember ? 'true' : 'false')
    toast.success('Account created successfully! (Development Mode)')
    return true
  }

  const signInWithGoogle = async () => {
    try {
      if (auth && firebaseInitialized.value && googleProvider) {
        // Set persistence before popup
        await setPersistence(auth, browserLocalPersistence)
        
        const result = await signInWithPopup(auth, googleProvider)
        await createOrUpdateUserProfile(result.user, 'google')
        
        // Persist session info for Google sign-in
        try {
          localStorage.setItem('userEmail', result.user.email || '')
          localStorage.setItem('userName', result.user.displayName || '')
          localStorage.setItem('rememberUser', 'true')
        } catch (e) {
          // ignore localStorage errors
        }
        toast.success('Google sign-in successful!')
        return
      } else {
        throw new Error('Firebase not configured')
      }
    } catch (error: any) {
      const errorCode = error?.code
      const errorMessage = error?.message || 'Failed to sign in with Google'
      
      console.error('Google sign-in error:', errorCode, errorMessage)
      
      // Handle specific Firebase errors
      if (errorCode === 'auth/network-request-failed') {
        toast.error('Network error. Please check your internet connection.')
        console.error('Firebase network error during Google sign-in:', errorMessage)
      } else if (errorCode === 'auth/popup-blocked') {
        toast.error('Sign-in popup was blocked. Please allow popups and try again.')
      } else if (errorCode === 'auth/popup-closed-by-user') {
        // User closed popup, no error needed
        console.log('Google sign-in cancelled by user')
        return
      } else if (errorCode === 'auth/operation-not-allowed' || !auth || !firebaseInitialized.value) {
        // Mock Google authentication
        console.warn('Firebase not available, using mock Google authentication')
        const mockUser = {
          uid: 'mock-google-user-' + Date.now(),
          email: 'user@google.com',
          displayName: 'Google User',
          photoURL: 'https://via.placeholder.com/150',
          providerData: [{ providerId: 'google.com' }]
        } as User
        
        setUser(mockUser)
        setUserProfile({
          uid: mockUser.uid,
          email: 'user@google.com',
          displayName: 'Google User',
          photoURL: 'https://via.placeholder.com/150',
          provider: 'google',
          createdAt: new Date().toISOString(),
          lastLoginAt: new Date().toISOString()
        })
        
        localStorage.setItem('userName', 'Google User')
        localStorage.setItem('userEmail', 'user@google.com')
        localStorage.setItem('rememberUser', 'true')
        toast.success('Google sign-in successful! (Development Mode)')
        return
      } else {
        toast.error('Google sign-in failed. Please try again.')
      }
      throw error
    }
  }

  const logout = async () => {
    try {
      if (auth) {
        await signOut(auth)
      }
    } catch (error) {
      console.warn('Firebase signout error:', error)
    }
    
    // Clear all auth data
    setUser(null)
    setUserProfile(null)
    localStorage.removeItem('userName')
    localStorage.removeItem('userEmail')
    localStorage.removeItem('rememberUser')
  }

  const value = {
    user,
    userProfile,
    loading,
    signIn,
    signUp,
    signInWithGoogle,
    logout
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}