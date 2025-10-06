'use client'

import { useSession } from "next-auth/react"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import GlassButton from "@/components/GlassButton"

export default function Onboarding() {
    const { status } = useSession() // removed unused `data`
    const router = useRouter()
    const [role, setRole] = useState<'STUDENT'|'TEACHER'>('STUDENT')

    useEffect(() => {
        if (status === 'unauthenticated') router.replace('/signin')
    }, [status, router])

    const save = async () => {
        await fetch('/api/user/init', {
            method: 'POST',
            headers: { 'Content-Type':'application/json' },
            body: JSON.stringify({ role }),
        })
        router.replace('/dashboard')
    }

    if (status === 'loading') return <div style={{ minHeight: '50vh' }} />

    return (
        <div className="p-6 max-w-md mx-auto">
            <h1 className="text-xl font-semibold mb-4">Choose your role</h1>
            <div className="flex gap-4">
                <button
                    className={`px-4 py-2 border ${role==='STUDENT'?'bg-violet-100':''}`}
                    onClick={()=>setRole('STUDENT')}
                >
                    Student
                </button>
                <button
                    className={`px-4 py-2 border ${role==='TEACHER'?'bg-violet-100':''}`}
                    onClick={()=>setRole('TEACHER')}
                >
                    Teacher
                </button>
            </div>
            <GlassButton onClick={save} className="mt-6 text-white font-bold">Continue</GlassButton>
        </div>
    )
}