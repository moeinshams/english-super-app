'use client'

import { useState } from 'react'
import GlassHeader from '@/components/GlassHeader'
import GlassFooter from '@/components/GlassFooter'
import GlassPanel from '@/components/GlassPanel'
import GlassProductCard from '@/components/GlassProductCard'
import GlassTeacherCard from '@/components/GlassTeacherCard'
import GlassSidebar from '@/components/GlassSidebar'
import { Menu } from 'lucide-react'
import GlassButton from "@/components/GlassButton";

export default function HomePage() {
    const [sidebarOpen, setSidebarOpen] = useState(false)
    return (
        <div className="bg-[#fdfcf8] text-[#2e2e2e] min-h-screen flex flex-col">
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



            <main className="flex-grow w-full max-w-[1400px] mx-auto px-8 py-16 flex flex-col gap-24">
                {/* 🧊 What is Linglow */}
                <section>
                    <GlassPanel>
                        <div className="text-center px-4 py-10 bg-[rgba(125,114,255,0.07)] rounded-2xl shadow-inner">
                            <h2 className="text-3xl font-bold text-[#7d72ff] mb-4">Master English. Elevate Your Future.</h2>
                            <p className="max-w-2xl mx-auto text-lg text-[#2e2e2e]/80">
                                Short, aspirational, goal-oriented.
                            </p>
                        </div>
                    </GlassPanel>
                </section>

                {/* 👩‍🏫 Top-Rated Teachers */}
                <section>
                    <h2 className="text-2xl font-bold mb-8 text-[#7d72ff] text-center">Our Top-Rated Teachers</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                        <div className="w-[280px]">
                            <GlassTeacherCard
                                name="Anna Smith"
                                image="/images/anna-smith.png"
                                rating={4.9}
                                reviews={120}
                                specialties={["Speaking", "IELTS"]}
                            />
                        </div>
                        <div className="w-[280px]">
                            <GlassTeacherCard
                                name="David Lee"
                                image="/images/david-lee.png"
                                rating={4.8}
                                reviews={98}
                                specialties={["Grammar", "Writing"]}
                            />
                        </div>
                        <div className="w-[280px]">
                            <GlassTeacherCard
                                name="Sara Johnson"
                                image="/images/sara-johnson.png"
                                rating={4.95}
                                reviews={143}
                                specialties={["TOEFL", "Business English"]}
                            />
                        </div>
                        <div className="w-[280px]">
                            <GlassTeacherCard
                                name="Mark Taylor"
                                image="/images/mark-taylor.png"
                                rating={4.92}
                                reviews={110}
                                specialties={["Listening", "Conversation"]}
                            />
                        </div>
                    </div>
                </section>

                {/* 🖼 Carousel + Side Image Section */}
                <section>
                    <div className="flex flex-col lg:flex-row items-center gap-12">
                        {/* Left image */}
                        <div className="w-full lg:w-1/2 flex justify-center">
                            <img
                                src="/images/landing-image-1.png"
                                alt="Learn English"
                                className="rounded-3xl w-full max-w-[500px] object-cover shadow-lg"
                            />
                        </div>

                        {/* Right carousel */}
                        <div className="w-full lg:w-1/2">
                            <GlassPanel>
                                <div className="overflow-hidden rounded-2xl">
                                    <div className="flex overflow-x-auto no-scrollbar snap-x snap-mandatory scroll-smooth">
                                        {['carousel-1.png', 'carousel-2.png', 'carousel-3.png'].map((src, i) => (
                                            <img
                                                key={i}
                                                src={`/images/${src}`}
                                                alt={`Carousel ${i + 1}`}
                                                className="w-[800px] h-auto snap-center shrink-0 object-cover rounded-2xl"
                                            />
                                        ))}
                                    </div>

                                    {/* 📌 Centered Button */}
                                    <div className="absolute top-7/5 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                                        <GlassButton>
                                            Book Your Course Now!
                                        </GlassButton>
                                    </div>
                                </div>
                            </GlassPanel>
                        </div>

                    </div>

                </section>

                {/* 🛍️ Product Cards Section */}
                <section>
                    <h2 className="text-2xl font-bold mb-8 text-[#7d72ff] text-center">Popular Learning Packages</h2>
                    <div className="flex flex-wrap justify-center gap-8">
                        <div className="w-[300px]">
                            <GlassProductCard
                                image="/images/conversation-mastery.png"
                                title="Conversation Mastery"
                                description="Boost your fluency with our best-selling speaking course."
                                price="$59"
                                link="/products/conversation-mastery"
                            />
                        </div>
                        <div className="w-[300px]">
                            <GlassProductCard
                                image="/images/grammar-intensive.png"
                                title="Grammar Intensive"
                                description="Fix your grammar once and for all with this structured course."
                                price="$39"
                                link="/products/grammar-intensive"
                            />
                        </div>
                        <div className="w-[300px]">
                            <GlassProductCard
                                image="/images/pronunciation-clinic.png"
                                title="Pronunciation Clinic"
                                description="Reduce your accent and sound more natural."
                                price="$45"
                                link="/products/pronunciation-clinic"
                            />
                        </div>
                        <div className="w-[300px]">
                            <GlassProductCard
                                image="/images/ielts-prep.png"
                                title="IELTS Prep Masterclass"
                                description="Prepare for your IELTS test with top strategies and practice."
                                price="$69"
                                link="/products/ielts-prep"
                            />
                        </div>
                    </div>
                </section>
            </main>

            <GlassFooter />
        </div>
    )
}