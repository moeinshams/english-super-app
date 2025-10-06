'use client'

import { useSession } from 'next-auth/react'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import GlassCard from '@/components/GlassCard'
import GlassInput from '@/components/GlassInput'
import GlassSelect from '@/components/GlassSelect'
import GlassButton from '@/components/GlassButton'

type UiRole = 'student' | 'teacher'
type ApiRole = 'STUDENT' | 'TEACHER' | 'ADMIN'
type Gender = 'male' | 'female' | 'other' | 'prefer_not_say'

export default function SignUpPage() {
    const { status } = useSession()
    const router = useRouter()

    const [role, setRole] = useState<UiRole>('student')
    const [fullName, setFullName] = useState('')
    const [dob, setDob] = useState('') // "YYYY-MM-DD" from <input type="date">
    const [gender, setGender] = useState<Gender>('male')

    const [saving, setSaving] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [ready, setReady] = useState(false)

    // must be authenticated to use signup
    useEffect(() => {
        if (status === 'unauthenticated') router.replace('/signin')
    }, [status, router])

    // if already registered (has name + dob) → go to dashboard; else show form
    useEffect(() => {
        if (status !== 'authenticated') return
        let cancelled = false
        ;(async () => {
            try {
                const res = await fetch('/api/me', { credentials: 'include' })
                if (res.status === 401) { router.replace('/signin'); return }
                if (!res.ok) { if (!cancelled) setReady(true); return }

                const { me } = await res.json() as { me?: { name?: string | null; dateOfBirth?: string | null } }
                if (me?.name && me?.dateOfBirth) {
                    router.replace('/dashboard')
                    return
                }
                if (!cancelled) setReady(true)
            } catch {
                if (!cancelled) setReady(true)
            }
        })()
        return () => { cancelled = true }
    }, [status, router])

    const handleSubmit = async () => {
        setError(null)

        if (!fullName.trim()) { setError('Please enter your full name.'); return }
        if (!/^\d{4}-\d{2}-\d{2}$/.test(dob)) { setError('Please pick your date of birth (YYYY-MM-DD).'); return }

        setSaving(true)
        try {
            const apiRole: ApiRole = role === 'student' ? 'STUDENT' : 'TEACHER'
            const res = await fetch('/api/user/init', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                credentials: 'include',
                body: JSON.stringify({
                    role: apiRole,
                    name: fullName.trim(),
                    gender,
                    dateOfBirth: dob,
                }),
            })

            if (!res.ok) {
                const data = (await res.json().catch(() => ({}))) as { error?: string }
                setError(data?.error || 'Failed to save profile')
                return
            }

            router.replace('/dashboard')
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : 'Failed to save profile'
            setError(msg)
        } finally {
            setSaving(false)
        }
    }

    if (status === 'loading') return <div style={{ minHeight: '50vh' }} />
    if (!ready) return <div style={{ minHeight: '50vh' }} />

    return (
        <main className="min-h-screen bg-[#fdfcf8] text-[#2e2e2e] flex items-center justify-center px-4">
            <GlassCard className="w-full max-w-[400px] text-center flex flex-col items-center py-8 px-6 gap-6">
                <h1 className="text-xl font-semibold">Sign Up</h1>

                {/* Role */}
                <div className="w-full max-w-[280px] mx-auto">
                    <GlassSelect
                        value={role}
                        onChange={(e) => setRole(e.target.value as UiRole)}
                        options={[
                            { value: 'student', label: 'Student' },
                            { value: 'teacher', label: 'Teacher' },
                        ]}
                    />
                </div>

                {/* Full name */}
                <div className="w-full max-w-[280px] mx-auto">
                    <GlassInput
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Full name"
                    />
                </div>

                {/* Date of birth */}
                <div className="w-full max-w-[280px] mx-auto">
                    <GlassInput
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        placeholder="Date of birth"
                    />
                </div>

                {/* Gender */}
                <div className="w-full max-w-[280px] mx-auto">
                    <GlassSelect
                        value={gender}
                        onChange={(e) => setGender(e.target.value as Gender)}
                        options={[
                            { value: 'male', label: 'Male' },
                            { value: 'female', label: 'Female' },
                            { value: 'other', label: 'Other' },
                            { value: 'prefer_not_say', label: 'Prefer not to say' },
                        ]}
                    />
                </div>

                {error && <p className="text-sm text-red-500 max-w-[280px]">{error}</p>}

                <div className="w-full max-w-[280px] mx-auto pt-2">
                    <GlassButton onClick={handleSubmit} className="w-full text-center">
                        {saving ? 'Saving...' : 'Continue'}
                    </GlassButton>
                </div>
            </GlassCard>
        </main>
    )
}