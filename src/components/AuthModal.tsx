'use client'

import { useState } from 'react'
import { signIn } from 'next-auth/react'
import {
  Box,
  Button,
  Input,
  VStack,
  HStack,
  Text,
  Heading,
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalCloseButton,
  Divider,
  FormControl,
  FormLabel,
  FormErrorMessage,
  useToast,
} from '@chakra-ui/react'

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [isLogin, setIsLogin] = useState(true)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const toast = useToast()

  const handleClose = () => {
    setErrors({})
    setFormData({ name: '', email: '', password: '', confirmPassword: '' })
    setIsLogin(true)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} isCentered>
      <ModalOverlay />
      <ModalContent maxW="md">
        <ModalHeader textAlign="center">
          {isLogin ? 'Sign In' : 'Create Account'}
        </ModalHeader>
        <ModalCloseButton />
        <ModalBody pb={6}>
          <VStack spacing={4}>
            {/* OAuth Buttons */}
            <VStack spacing={3} width="100%">
              <Button
                width="100%"
                variant="outline"
                onClick={() => signIn('google', { callbackUrl: '/' })}
                leftIcon={<Text>🔍</Text>}
              >
                Continue with Google
              </Button>
              <Button
                width="100%"
                variant="outline"
                onClick={() => signIn('facebook', { callbackUrl: '/' })}
                leftIcon={<Text>📘</Text>}
              >
                Continue with Facebook
              </Button>
            </VStack>

            <Divider />

            {/* Credentials Form */}
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <VStack spacing={4}>
                {!isLogin && (
                  <FormControl isInvalid={!!errors.name}>
                    <FormLabel>Full Name</FormLabel>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Enter your full name"
                    />
                    <FormErrorMessage>{errors.name}</FormErrorMessage>
                  </FormControl>
                )}

                <FormControl isInvalid={!!errors.email}>
                  <FormLabel>Email</FormLabel>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                  />
                  <FormErrorMessage>{errors.email}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={!!errors.password}>
                  <FormLabel>Password</FormLabel>
                  <Input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder="Enter your password"
                  />
                  <FormErrorMessage>{errors.password}</FormErrorMessage>
                </FormControl>

                {!isLogin && (
                  <FormControl isInvalid={!!errors.confirmPassword}>
                    <FormLabel>Confirm Password</FormLabel>
                    <Input
                      type="password"
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm your password"
                    />
                    <FormErrorMessage>{errors.confirmPassword}</FormErrorMessage>
                  </FormControl>
                )}

                <Button
                  type="submit"
                  colorScheme="brand"
                  width="100%"
                  isLoading={isLoading}
                >
                  {isLogin ? 'Sign In' : 'Create Account'}
                </Button>
              </VStack>
            </form>

            {/* Toggle between login/signup */}
            <Text fontSize="sm">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <Button
                variant="link"
                colorScheme="brand"
                size="sm"
                onClick={() => {
                  setIsLogin(!isLogin)
                  setErrors({})
                  setFormData({ name: '', email: '', password: '', confirmPassword: '' })
                }}
              >
                {isLogin ? 'Sign up' : 'Sign in'}
              </Button>
            </Text>
          </VStack>
        </ModalBody>
      </ModalContent>
    </Modal>
  )

  function handleInputChange(e: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setIsLoading(true)
    setErrors({})

    // Validation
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

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      setIsLoading(false)
      return
    }

    try {
      if (isLogin) {
        // Sign in
        const result = await signIn('credentials', {
          email: formData.email,
          password: formData.password,
          redirect: false,
        })

        if (result?.error) {
          setErrors({ email: 'Invalid email or password' })
        } else {
          toast({
            title: 'Success',
            description: 'Signed in successfully',
            status: 'success',
            duration: 3000,
            isClosable: true,
          })
          handleClose()
        }
      } else {
        // Sign up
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
          await signIn('credentials', {
            email: formData.email,
            password: formData.password,
            redirect: false,
          })
          toast({
            title: 'Success',
            description: 'Account created and signed in successfully',
            status: 'success',
            duration: 3000,
            isClosable: true,
          })
          handleClose()
        } else {
          const error = await response.json()
          setErrors({ email: error.message || 'Failed to create account' })
        }
      }
    } catch (error) {
      setErrors({ email: 'Something went wrong' })
    } finally {
      setIsLoading(false)
    }
  }
}
