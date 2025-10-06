'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import GlassCard from '@/components/GlassCard'
import GlassInput from '@/components/GlassInput'
import GlassButton from '@/components/GlassButton'

type Slot = { id: string; startTime: string; endTime: string }

export default function TeacherAvailabilityPage() {
    const [slots, setSlots] = useState<Slot[]>([])
    const [start, setStart] = useState('')
    const [end, setEnd] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)

    const load = async (): Promise<void> => {
        setLoading(true)
        setError(null)
        try {
            const res = await fetch('/api/availability/list', { credentials: 'include' })
            if (!res.ok) throw new Error('Failed to load slots')
            const data = (await res.json()) as { slots: Slot[] }
            setSlots(data.slots || [])
        } catch (e: unknown) {
            const msg = e instanceof Error ? e.message : 'Failed to load slots'
            setError(msg)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { void load() }, [])

    const create = async (): Promise<void> => {
        setError(null)
        if (!start || !end) { setError('Select start and end'); return }

        const startISO = new Date(start).toISOString()
        const endISO = new Date(end).toISOString()

        const res = await fetch('/api/availability/create', {
            method: 'POST',
            headers: { 'Content-Type':'application/json' },
            credentials: 'include',
            body: JSON.stringify({ startISO, endISO })
        })

        if (!res.ok) {
            const d = (await res.json().catch(()=>({}))) as { error?: string }
            setError(d?.error || 'Failed to create')
            return
        }

        setStart(''); setEnd('')
        await load() // await to satisfy “missing await”
    }

    const remove = async (id: string): Promise<void> => {
        const res = await fetch('/api/availability/delete', {
            method: 'POST',
            headers: { 'Content-Type':'application/json' },
            credentials: 'include',
            body: JSON.stringify({ id })
        })
        if (res.ok) await load() // await to avoid “promise ignored”
    }

    return (
        <main className="min-h-screen bg-[#fdfcf8] text-[#2e2e2e] flex flex-col items-center px-4 py-8 gap-6">
            {/* Back to Dashboard */}
            <div className="w-full max-w-[640px]">
                <Link href="/dashboard">
                    <GlassButton className="px-4 py-2 text-white">
                        ← Back to Dashboard
                    </GlassButton>
                </Link>
            </div>

            <GlassCard className="w-full max-w-[640px] py-8 px-6 space-y-6">
                <h1 className="text-2xl md:text-3xl font-semibold text-center">Manage Availability</h1>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <GlassInput
                        type="datetime-local"
                        value={start}
                        onChange={(e)=>setStart(e.target.value)}
                        placeholder="Start"
                    />
                    <GlassInput
                        type="datetime-local"
                        value={end}
                        onChange={(e)=>setEnd(e.target.value)}
                        placeholder="End"
                    />
                </div>

                <GlassButton onClick={create} className="w-full text-center text-white">Add Slot</GlassButton>

                {error && <p className="text-sm text-red-500 text-center">{error}</p>}

                <div className="space-y-2">
                    {loading ? <p>Loading...</p> : slots.length === 0 ? <p>No slots yet</p> :
                        slots.map(s => (
                            <div key={s.id} className="flex items-center justify-between border rounded-xl px-4 py-2">
                <span className="text-sm">
                  {new Date(s.startTime).toLocaleString()} → {new Date(s.endTime).toLocaleString()}
                </span>
                                <GlassButton onClick={() => void remove(s.id)}>Delete</GlassButton>
                            </div>
                        ))
                    }
                </div>
            </GlassCard>
        </main>
    )
}