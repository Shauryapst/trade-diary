'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'

interface AuthFormData {
  name: string
  email: string
  password: string
  confirmPassword: string
}

export function useAuth() {
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = (formData: AuthFormData, isLogin: boolean) => {
    const newErrors: Record<string, string> = {}
    
    if (!formData.email) newErrors.email = 'Email is required'
    if (!formData.password) newErrors.password = 'Password is required'
    
    if (!isLogin) {
      if (!formData.name) newErrors.name = 'Full name is required'
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = 'Passwords do not match'
      }
      if (formData.password.length < 6) {
        newErrors.password = 'Password must be at least 6 characters'
      }
    }

    return newErrors
  }

  const handleSignIn = async (email: string, password: string) => {
    setIsLoading(true)
    setErrors({})

    try {
      const result = await signIn('credentials', {
        email,
        password,
        redirect: false,
      })

      if (result?.error) {
        setErrors({ email: 'Invalid email or password' })
        return false
      }
      return true
    } catch (error) {
      setErrors({ email: 'Something went wrong' })
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const handleSignUp = async (formData: AuthFormData) => {
    setIsLoading(true)
    setErrors({})

    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        }),
      })

      if (response.ok) {
        // Auto sign in after successful signup
        const signInResult = await signIn('credentials', {
          email: formData.email,
          password: formData.password,
          redirect: false,
        })
        
        if (signInResult?.error) {
          setErrors({ email: 'Account created but sign in failed' })
          return false
        }
        return true
      } else {
        const error = await response.json()
        setErrors({ email: error.message || 'Failed to create account' })
        return false
      }
    } catch (error) {
      setErrors({ email: 'Something went wrong' })
      return false
    } finally {
      setIsLoading(false)
    }
  }

  const clearErrors = () => {
    setErrors({})
  }

  return {
    isLoading,
    errors,
    validateForm,
    handleSignIn,
    handleSignUp,
    clearErrors,
  }
}
