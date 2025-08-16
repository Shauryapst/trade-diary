'use client'

import { signOut } from 'next-auth/react'
import {
  Box,
  Button,
  VStack,
  HStack,
  Text,
  Heading,
  Container,
} from '@chakra-ui/react'

interface DashboardProps {
  userName?: string | null
}

export function Dashboard({ userName }: DashboardProps) {
  return (
    <Container maxW="container.xl" py={10}>
      <VStack spacing={8}>
        <Box textAlign="center">
          <Heading size="2xl">Welcome back, {userName}!</Heading>
          <Text fontSize="lg" color="gray.600" mt={2}>
            Ready to track your trades?
          </Text>
        </Box>
        
        <HStack spacing={4}>
          <Button colorScheme="brand" size="lg">
            Add New Trade
          </Button>
          <Button variant="outline" colorScheme="brand" size="lg">
            View Trades
          </Button>
          <Button variant="outline" colorScheme="gray" size="lg" onClick={() => signOut()}>
            Sign Out
          </Button>
        </HStack>
      </VStack>
    </Container>
  )
}
