'use client'

import { Suspense, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useSession, signIn } from 'next-auth/react'
import GlassButton from '@/components/GlassButton'
import GlassCard from '@/components/GlassCard'

function SignInPageContent() {
  const router = useRouter()
  const { status } = useSession()
  const search = useSearchParams()
  const error = search.get('error')

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/dashboard')
    }
  }, [status, router])

  return (
    <div className="flex items-center justify-center h-screen bg-gray-950 text-white">
      <GlassCard>
        <h1 className="text-2xl font-semibold mb-4">Sign in to Lingimo</h1>

        {error && (
          <div className="mb-4 text-red-400 text-sm">
            ❌ Login failed: {error}
          </div>
        )}

        <GlassButton onClick={() => signIn('google')}>
          Sign in with Google
        </GlassButton>
      </GlassCard>
    </div>
  )
}

export default function SignInPage() {
  return (
    <Suspense fallback={<div className="text-white text-center mt-20">Loading...</div>}>
      <SignInPageContent />
    </Suspense>
  )
}
