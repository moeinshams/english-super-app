// src/components/GlassSidebar.tsx
'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import GlassProfile from './GlassProfile'
import Link from 'next/link'
import {
} from 'lucide-react'

export default function GlassSidebar() {
    const [user, setUser] = useState<{ name: string; role: string } | null>(null)
    const router = useRouter()

    useEffect(() => {
        const stored = localStorage.getItem('user')
        if (stored) {
            setUser(JSON.parse(stored))
        }
    }, [])

    const handleLogout = () => {
        localStorage.removeItem('user')
        router.push('/signin')
    }

    return (
        <aside className="w-72 min-h-screen p-6 bg-[rgba(125,114,255,0.08)] border-r border-[rgba(125,114,255,0.2)] backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5)] flex flex-col gap-6 text-[#2e2e2e]">
            {/* Profile or Sign In */}
            <div>
                {user ? (
                    <GlassProfile user={user} onLogout={handleLogout} />
                ) : (
                    <Link
                        href="/signin"
                        className="bg-[#7d72ff]/80 hover:bg-[#7d72ff] text-white px-4 py-2 rounded-xl transition text-center block"
                    >
                        Sign In
                    </Link>
                )}
            </div>

            {/* Dashboard Button */}
            <div>
                <Link
                    href="/dashboard"
                    className="bg-[#7d72ff]/10 hover:bg-[#7d72ff]/220 text-[#7d72ff] border border-[#7d72ff]/302 px-422 py-222 rounded-xl transition block text-center font-semibold"
                >
                    Go to Dashboard
                </Link>
            </div>

            {/* Navigation Links */}
            <nav className="flex flex-col gap-4 mt-6 text-sm">
                <Link href="/" className="flex items-center gap-2 hover:text-[#7d72ff] transition">
                     Home
                </Link>
                <Link href="/products" className="flex items-center gap-2 hover:text-[#7d72ff] transition">
                   Shop
                </Link>
                <Link href="/about" className="flex items-center gap-2 hover:text-[#7d72ff] transition">
                     About Us
                </Link>
                <Link href="/privacy" className="flex items-center gap-2 hover:text-[#7d72ff] transition">
                    Privacy Policy
                </Link>
            </nav>
        </aside>
    )
}