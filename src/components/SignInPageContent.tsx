'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect } from 'react';
import { useSession, signIn } from 'next-auth/react';
import GlassButton from '@/components/GlassButton';
import GlassCard from '@/components/GlassCard';

export default function SignInPageContent() {
  const router = useRouter();
  const { status } = useSession();
  const search = useSearchParams();
  const error = search.get('error');

  useEffect(() => {
    if (status === 'authenticated') {
      router.replace('/dashboard');
    }
  }, [status, router]);

  return (
    <div className="w-full h-screen flex justify-center items-center">
      <GlassCard>
        <h1 className="text-xl font-bold mb-4">Sign In</h1>
        {error && (
          <div className="text-red-500 text-sm mb-2">
            {error === 'OAuthAccountNotLinked'
              ? 'Account already exists with a different provider.'
              : 'Login failed. Please try again.'}
          </div>
        )}
        <GlassButton onClick={() => signIn('google')} className="w-full">
          Continue with Google
        </GlassButton>
      </GlassCard>
    </div>
  );
}
