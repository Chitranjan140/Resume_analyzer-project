/**
 * Firebase Error Handler Utility
 * Provides user-friendly error messages and logging for Firebase operations
 */

export interface FirebaseErrorInfo {
  message: string
  userMessage: string
  code: string
  isNetworkError: boolean
  isRetryable: boolean
}

export const getFirebaseErrorInfo = (error: any): FirebaseErrorInfo => {
  const code = error?.code || 'unknown'
  const message = error?.message || 'An unknown error occurred'

  // Map Firebase error codes to user-friendly messages
  const errorMap: Record<string, Omit<FirebaseErrorInfo, 'code' | 'message'>> = {
    'auth/network-request-failed': {
      userMessage: 'Network error. Please check your internet connection and try again.',
      isNetworkError: true,
      isRetryable: true
    },
    'auth/user-not-found': {
      userMessage: 'User not found. Please sign up.',
      isNetworkError: false,
      isRetryable: false
    },
    'auth/wrong-password': {
      userMessage: 'Incorrect password. Please try again.',
      isNetworkError: false,
      isRetryable: false
    },
    'auth/invalid-email': {
      userMessage: 'Invalid email address.',
      isNetworkError: false,
      isRetryable: false
    },
    'auth/user-disabled': {
      userMessage: 'This account has been disabled.',
      isNetworkError: false,
      isRetryable: false
    },
    'auth/too-many-requests': {
      userMessage: 'Too many login attempts. Please try again later.',
      isNetworkError: false,
      isRetryable: true
    },
    'auth/email-already-in-use': {
      userMessage: 'An account with this email already exists. Please log in.',
      isNetworkError: false,
      isRetryable: false
    },
    'auth/weak-password': {
      userMessage: 'Password is too weak. Please choose a stronger password.',
      isNetworkError: false,
      isRetryable: false
    },
    'auth/operation-not-allowed': {
      userMessage: 'This operation is not allowed.',
      isNetworkError: false,
      isRetryable: false
    },
    'auth/popup-blocked': {
      userMessage: 'Sign-in popup was blocked. Please allow popups and try again.',
      isNetworkError: false,
      isRetryable: true
    },
    'auth/popup-closed-by-user': {
      userMessage: 'Sign-in cancelled.',
      isNetworkError: false,
      isRetryable: true
    }
  }

  const errorInfo = errorMap[code]

  return {
    code,
    message,
    userMessage: errorInfo?.userMessage || message || 'Something went wrong. Please try again.',
    isNetworkError: errorInfo?.isNetworkError || false,
    isRetryable: errorInfo?.isRetryable || false
  }
}

/**
 * Retry logic for network errors
 * Exponential backoff with jitter
 */
export const withRetry = async <T>(
  fn: () => Promise<T>,
  maxAttempts: number = 3,
  initialDelay: number = 1000
): Promise<T> => {
  let lastError: any
  
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    try {
      return await fn()
    } catch (error: any) {
      lastError = error
      const errorInfo = getFirebaseErrorInfo(error)
      
      // Don't retry if not a retryable error
      if (!errorInfo.isRetryable) {
        throw error
      }
      
      // Don't retry on last attempt
      if (attempt === maxAttempts - 1) {
        throw error
      }
      
      // Exponential backoff with jitter
      const delay = initialDelay * Math.pow(2, attempt) + Math.random() * 1000
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
  
  throw lastError
}

/**
 * Check if device has network connectivity
 */
export const checkNetworkConnectivity = async (): Promise<boolean> => {
  try {
    // Try to fetch a small resource from a CDN
    const response = await fetch('https://www.gstatic.com/firebasejs/ping.html', {
      method: 'HEAD',
      mode: 'no-cors',
      cache: 'no-cache'
    })
    return true
  } catch (error) {
    return false
  }
}

/**
 * Log Firebase errors for debugging
 */
export const logFirebaseError = (context: string, error: any): void => {
  const errorInfo = getFirebaseErrorInfo(error)
  console.error(`[${context}]`, {
    code: errorInfo.code,
    message: errorInfo.message,
    userMessage: errorInfo.userMessage,
    isNetworkError: errorInfo.isNetworkError,
    timestamp: new Date().toISOString()
  })
}
