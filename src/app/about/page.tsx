/* eslint-disable react/no-unescaped-entities */
'use client'

import { useState } from 'react'
import GlassHeader from '@/components/GlassHeader'
import GlassFooter from '@/components/GlassFooter'
import GlassSidebar from '@/components/GlassSidebar'
import GlassPanel from '@/components/GlassPanel'
import { Menu } from 'lucide-react'

export default function AboutPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)

    return (
        <div className="bg-[#fdfcf8] text-[#2e2e2e] min-h-screen flex flex-col">
            <GlassHeader />

            {/* Sidebar Toggle Button */}
            <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="fixed top-[130px] left-6 z-50 p-2 bg-white/80 rounded-lg shadow hover:bg-white transition"
            >
                <Menu size={20} />
            </button>

            {/* Sidebar */}
            <div
                className={`fixed top-0 left-0 h-full z-40 transition-transform duration-300 ease-in-out ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                } w-72 bg-[rgba(255,255,255,0.08)] border-r border-[rgba(125,114,255,0.2)] backdrop-blur-[10px] p-6 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_4px_20px_rgba(125,114,255,0.15)]`}
            >
                <GlassSidebar />
            </div>

            <main className="flex-grow px-10 py-16 max-w-screen-xl mx-auto ml-0 md:ml-72">
                <GlassPanel>
                    <div className="px-6 py-10 bg-[rgba(125,114,255,0.07)] rounded-2xl shadow-inner space-y-6">
                        <h1 className="text-3xl font-bold text-[#7d72ff] mb-4">Who We Are</h1>

                        <p className="text-[#2e2e2e]/80 text-lg leading-relaxed">
                            Linglow is not just an English learning app — it's a global community built on clarity, creativity, and connection.
                            Founded by educators and designers with a shared passion for technology and human progress, Linglow brings a new level of warmth, precision, and beauty to the language learning experience.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">Our Mission</h2>
                        <p className="text-[#2e2e2e]/80">
                            We believe that language is not a barrier — it’s a bridge. Our mission is to make fluent, confident communication in English accessible to everyone, everywhere.
                            We do this by combining expert instruction with world-class design and responsive technology.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">What Makes Linglow Different</h2>
                        <ul className="list-disc list-inside pl-4 text-[#2e2e2e]/80">
                            <li>We design everything to feel beautiful and intuitive — no clunky menus or outdated interfaces.</li>
                            <li>Our instructors are hand-picked, experienced, and empowered with tools to deliver next-level sessions.</li>
                            <li>We focus on real-world language: how it's actually used in careers, travel, academia, and relationships.</li>
                            <li>We care deeply about your experience — both in the app and beyond it.</li>
                        </ul>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">Where We’re Going</h2>
                        <p className="text-[#2e2e2e]/80">
                            The future of Linglow includes AI-based feedback, personalized coaching, global live classrooms, and even partnerships with top universities and companies.
                            We're building the most human, joyful, and effective way to learn and teach English — with community at the heart of it all.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">Join Us</h2>
                        <p className="text-[#2e2e2e]/80">
                            Whether you're a learner, a teacher, or someone who believes in the power of language, we invite you to grow with us.
                            This is just the beginning — and we’re so glad you’re here.
                        </p>

                        <p className="text-sm text-gray-500 mt-6">
                            © {new Date().getFullYear()} Linglow. Built with love and purpose.
                        </p>
                    </div>
                </GlassPanel>
            </main>

            <GlassFooter />
        </div>
    )
}