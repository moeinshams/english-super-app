'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import GlassCard from '@/components/GlassCard'
import GlassSelect from '@/components/GlassSelect'
import GlassButton from '@/components/GlassButton'

type Teacher = { id: string; name: string | null }
type Slot = { id: string; startTime: string; endTime: string }

export default function BookLessonPage() {
    const [teachers, setTeachers] = useState<Teacher[]>([])
    const [teacherId, setTeacherId] = useState<string>('')
    const [slots, setSlots] = useState<Slot[]>([])
    const [selectedSlot, setSelectedSlot] = useState<string>('')
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        ;(async () => {
            const r = await fetch('/api/teachers/list'); if (!r.ok) return
            const { teachers } = await r.json()
            setTeachers(teachers)
            if (teachers[0]) setTeacherId(teachers[0].id)
        })()
    }, [])

    useEffect(() => {
        if (!teacherId) return
            ;(async () => {
            const r = await fetch('/api/availability/list?teacherId=' + teacherId, { credentials: 'include' })
            if (!r.ok) { setSlots([]); setSelectedSlot(''); return }
            const { slots } = await r.json()
            setSlots(slots)
            setSelectedSlot(slots[0]?.id ?? '')
        })()
    }, [teacherId])

    const book = async () => {
        setError(null)
        const slot = slots.find(s => s.id === selectedSlot)
        if (!slot) { setError('Select a slot'); return }
        const res = await fetch('/api/lessons/book', {
            method: 'POST',
            headers: { 'Content-Type':'application/json' },
            credentials: 'include',
            body: JSON.stringify({ teacherId, startISO: slot.startTime, endISO: slot.endTime })
        })
        if (!res.ok) {
            const d = await res.json().catch(()=>({}))
            setError(d?.error || 'Failed to book')
            return
        }
        // optional: redirect to dashboard
        // router.replace('/dashboard')
        alert('Booked! Check your dashboard.')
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
                <h1 className="text-2xl md:text-3xl font-semibold text-center">Book a Lesson</h1>

                <div className="w-full max-w-[280px] mx-auto">
                    <GlassSelect
                        value={teacherId}
                        onChange={(e)=>setTeacherId(e.target.value)}
                        options={teachers.map(t => ({ value: t.id, label: t.name ?? 'Teacher' }))}
                    />
                </div>

                <div className="w-full max-w-[280px] mx-auto">
                    {slots.length === 0 ? (
                        <p className="text-sm text-[#2e2e2e]/60 text-center">No available slots for this teacher yet.</p>
                    ) : (
                        <GlassSelect
                            value={selectedSlot}
                            onChange={(e)=>setSelectedSlot(e.target.value)}
                            options={slots.map(s => ({
                                value: s.id,
                                label: `${new Date(s.startTime).toLocaleString()} → ${new Date(s.endTime).toLocaleString()}`
                            }))}
                        />
                    )}
                </div>

                {error && <p className="text-sm text-red-500 text-center">{error}</p>}

                <GlassButton onClick={book} className="w-full text-center">Book</GlassButton>
            </GlassCard>
        </main>
    )
}