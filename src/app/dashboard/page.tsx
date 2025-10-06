'use client'

import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { signOut } from 'next-auth/react'

import GlassHeader from '@/components/GlassHeader'
import GlassFooter from '@/components/GlassFooter'
import GlassPanel from '@/components/GlassPanel'
import GlassProfile from '@/components/GlassProfile'
import GlassCalendar from '@/components/GlassCalendar'
import GlassUpcomingSessions from '@/components/GlassUpcomingSessions'
import GlassWeeklyProgress from '@/components/GlassWeeklyProgress'
import GlassRecommendations from '@/components/GlassRecommendations'
import GlassIncomePanel from '@/components/GlassIncomePanel'
import GlassTeacherPanel from '@/components/GlassTeacherPanel'
import GlassSidebar from '@/components/GlassSidebar'
import GlassButton from '@/components/GlassButton'
import { Menu } from 'lucide-react'

type Lang = 'en' | 'fa'
type RoleLower = 'student' | 'teacher'

type LessonListResponse = {
    role: 'STUDENT' | 'TEACHER'
    lessons: {
        id: string
        startTime: string
        endTime: string
        status: 'UPCOMING' | 'COMPLETED' | 'CANCELED'
        teacher?: { name?: string | null }
        student?: { name?: string | null }
    }[]
}

export default function DashboardPage() {
    const router = useRouter()
    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [lang, setLang] = useState<Lang>('en')
    const [user, setUser] = useState<{ name: string; role: RoleLower } | null>(null)
    const [loading, setLoading] = useState(true)
    const [calendarSessions, setCalendarSessions] = useState<{ date: string; title: string }[]>([])

    useEffect(() => {
        let cancelled = false
        ;(async () => {
            try {
                const who = await fetch('/api/me', { credentials: 'include' })
                if (who.status === 401) { router.replace('/signin'); return }
                if (!who.ok) { router.replace('/signin'); return }
                const { me } = await who.json()

                if (!me?.name || !me?.dateOfBirth) { router.replace('/signup'); return }

                const u: { name: string; role: RoleLower } = {
                    name: me.name ?? 'User',
                    role: me.role === 'TEACHER' ? 'teacher' : 'student'
                }

                if (!cancelled) {
                    setUser(u)
                    try {
                        localStorage.setItem('user', JSON.stringify(u))
                        const storedLang = localStorage.getItem('lang') as Lang | null
                        if (storedLang) setLang(storedLang)
                    } catch {}
                }

                const res = await fetch('/api/lessons/list', { credentials: 'include' })
                if (res.ok) {
                    const data: LessonListResponse = await res.json()
                    const entries = data.lessons.map(l => {
                        const date = new Date(l.startTime).toISOString().slice(0, 10)
                        const partner =
                            u.role === 'teacher' ? (l.student?.name ?? 'Student') : (l.teacher?.name ?? 'Teacher')
                        const title = lang === 'fa' ? `جلسه با ${partner}` : `Lesson with ${partner}`
                        return { date, title }
                    })
                    if (!cancelled) setCalendarSessions(entries)
                }
            } catch {
                router.replace('/signin')
            } finally {
                if (!cancelled) setLoading(false)
            }
        })()
        return () => { cancelled = true }
    }, [router, lang])

    const handleLogout = async () => {
        try { localStorage.removeItem('user') } catch {}
        await signOut({ callbackUrl: '/signin' })
    }

    const studentRecs = [
        {
            image: '/images/rec1.jpg',
            title: { en: 'Common Grammar Mistakes', fa: 'اشتباهات رایج گرامری' },
            description: { en: 'Quick video guide on avoiding top grammar errors.', fa: 'راهنمای ویدیویی برای جلوگیری از اشتباهات گرامری.' },
            link: '#'
        },
        {
            image: '/images/rec2.jpg',
            title: { en: 'Listening Challenge', fa: 'چالش شنیداری' },
            description: { en: 'Boost comprehension with this 30-minute challenge.', fa: 'درک مطلب خود را با این چالش ۳۰ دقیقه‌ای افزایش دهید.' },
            link: '#'
        },
        {
            image: '/images/rec3.jpg',
            title: { en: 'Debate Club Invite', fa: 'دعوت به باشگاه مناظره' },
            description: { en: 'Join our weekly speaking-focused debate room.', fa: 'به اتاق مناظره هفتگی ما بپیوندید.' },
            link: '#'
        }
    ]
    const recommendations = studentRecs.map(r => ({
        ...r,
        title: r.title[lang],
        description: r.description[lang]
    }))

    if (loading || !user) return <p className="text-center mt-20 text-[#2e2e2e]">Loading...</p>

    const upcoming = calendarSessions.slice(0, 5)

    return (
        <div className="bg-[#fdfcf8] text-[#2e2e2e] min-h-screen flex flex-col" dir={lang === 'fa' ? 'rtl' : 'ltr'}>
            <GlassHeader />

            {/* Sidebar Toggle Button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="fixed top-[230px] left-6 z-50 p-2 bg-white/80 rounded-lg shadow hover:bg-white transition"
            >
                <Menu size={20} />
            </button>

            {/* Sidebar */}
            <div
                className={`fixed top-[0px] left-0 h-full z-10 transition-transform duration-300 ease-in-out ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } w-72 bg-[rgba(255,255,255,0.08)] border-r border-[rgba(125,114,255,0.2)] backdrop-blur-[10px] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_20px_rgba(125,114,255,0.15)]`}
            >
                <GlassSidebar />
            </div>

            <main className="flex-grow px-6 py-16">
                <div className="max-w-screen-xl mx-auto grid [grid-template-columns:1fr_2fr] gap-8">
                    {/* Profile */}
                    <GlassPanel>
                        <GlassProfile user={user} onLogout={handleLogout} />
                    </GlassPanel>

                    {/* Calendar */}
                    <GlassPanel>
                        <GlassCalendar sessions={calendarSessions} />
                    </GlassPanel>

                    {/* 🔹 Actions panel (tiny, no design change) */}
                    <GlassPanel>
                        <div className="flex items-center justify-between gap-4">
                            {user.role === 'teacher' ? (
                                <>
                                    <div className="text-sm text-[#2e2e2e]/70">
                                        {lang === 'fa' ? 'زمان‌های آزاد خودت رو تنظیم کن تا دانشجوها رزرو کنند.' : 'Set your availability so students can book you.'}
                                    </div>
                                    <Link href="/teacher/availability">
                                        <GlassButton className="px-4 py-2 text-white">
                                            {lang === 'fa' ? 'تنظیم زمان‌های آزاد' : 'Set Availability'}
                                        </GlassButton>
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <div className="text-sm text-[#2e2e2e]/70">
                                        {lang === 'fa' ? 'استاد پیدا کن و جلسه رزرو کن.' : 'Find a teacher and book a lesson.'}
                                    </div>
                                    <Link href="/book">
                                        <GlassButton className="px-4 py-2 text-white">
                                            {lang === 'fa' ? 'رزرو جلسه' : 'Book a Lesson'}
                                        </GlassButton>
                                    </Link>
                                </>
                            )}
                        </div>
                    </GlassPanel>

                    {/* Upcoming */}
                    <GlassPanel>
                        <GlassUpcomingSessions sessions={upcoming} />
                    </GlassPanel>

                    {user.role === 'student' ? (
                        <>
                            <GlassPanel>
                                <GlassWeeklyProgress />
                            </GlassPanel>
                            <div className="col-span-2">
                                <GlassPanel>
                                    <GlassRecommendations items={recommendations} />
                                </GlassPanel>
                            </div>
                        </>
                    ) : (
                        <>
                            <GlassPanel>
                                <GlassIncomePanel
                                    data={[
                                        { month: { en: 'June', fa: 'ژوئن' }, amount: 1240 },
                                        { month: { en: 'July', fa: 'جولای' }, amount: 980 },
                                        { month: { en: 'August', fa: 'اوت' }, amount: 1325 }
                                    ].map((m) => ({ month: m.month[lang], amount: m.amount }))}
                                />
                            </GlassPanel>
                            <div className="col-span-2">
                                <GlassPanel>
                                    <GlassTeacherPanel />
                                </GlassPanel>
                            </div>
                        </>
                    )}
                </div>
            </main>

            <GlassFooter />
        </div>
    )
}
