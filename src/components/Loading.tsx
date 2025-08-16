'use client'

import {
  Container,
  Text,
  Spinner,
  VStack,
} from '@chakra-ui/react'

export function Loading() {
  return (
    <Container maxW="container.xl" py={10}>
      <VStack spacing={4}>
        <Spinner size="lg" color="brand.500" />
        <Text>Loading...</Text>
      </VStack>
    </Container>
  )
}
