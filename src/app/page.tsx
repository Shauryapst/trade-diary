'use client'

import { useState } from 'react'
import { useSession } from 'next-auth/react'
import { AuthModal } from '@/components/AuthModal'
import { Dashboard } from '@/components/Dashboard'
import { Landing } from '@/components/Landing'
import { Loading } from '@/components/Loading'

export default function Home() {
  const { data: session, status } = useSession()
  const [showAuthModal, setShowAuthModal] = useState(false)

  // If loading, show loading state
  if (status === 'loading') {
    return <Loading />
  }

  // If not authenticated, show landing page
  if (!session) {
    return (
      <>
        <Landing onGetStarted={() => setShowAuthModal(true)} />
        <AuthModal 
          isOpen={showAuthModal} 
          onClose={() => setShowAuthModal(false)} 
        />
      </>
    )
  }

  // If authenticated, show dashboard
  return <Dashboard userName={session.user?.name} />
}
