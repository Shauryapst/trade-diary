'use client'

import {
  Box,
  Button,
  VStack,
  Text,
  Heading,
  Container,
} from '@chakra-ui/react'

interface LandingProps {
  onGetStarted: () => void
}

export function Landing({ onGetStarted }: LandingProps) {
  return (
    <Container maxW="container.xl" py={10}>
      <VStack spacing={8} textAlign="center">
        <Heading size="2xl">Welcome to Trade Diary</Heading>
        <Text fontSize="lg" color="gray.600" maxW="2xl">
          Track your trades, analyze performance, and improve your trading strategy
        </Text>
        
        {/* Placeholder for stock image/animation */}
        <Box 
          w="400px" 
          h="300px" 
          bg="gray.100" 
          borderRadius="lg" 
          display="flex" 
          alignItems="center" 
          justifyContent="center"
        >
          <Text color="gray.500">📈 Trading Animation/Image Here</Text>
        </Box>
        
        <Button colorScheme="brand" size="lg" onClick={onGetStarted}>
          Get Started
        </Button>
      </VStack>
    </Container>
  )
}
