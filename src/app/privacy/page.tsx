'use client'

import { useState } from 'react'
import GlassHeader from '@/components/GlassHeader'
import GlassFooter from '@/components/GlassFooter'
import GlassSidebar from '@/components/GlassSidebar'
import GlassPanel from '@/components/GlassPanel'
import { Menu } from 'lucide-react'

export default function PrivacyPage() {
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
                        <h1 className="text-3xl font-bold text-[#7d72ff] mb-4">Privacy Policy</h1>

                        <p className="text-[#2e2e2e]/80 text-lg leading-relaxed">
                            At Lingimo, we are committed to protecting your personal information and respecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our website and services.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">1. Information We Collect</h2>
                        <p className="text-[#2e2e2e]/80">
                            We collect information that you voluntarily provide when registering, subscribing, or contacting us, including:
                        </p>
                        <ul className="list-disc list-inside pl-4 text-[#2e2e2e]/80">
                            <li>Full name</li>
                            <li>Email address</li>
                            <li>Phone number (optional)</li>
                            <li>Profile preferences and language level</li>
                        </ul>

                        <p className="text-[#2e2e2e]/80">
                            We also collect non-personal data through cookies and analytics tools, such as browser type, device, and usage patterns, to improve your experience.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">2. How We Use Your Information</h2>
                        <p className="text-[#2e2e2e]/80">
                            We use your data to:
                        </p>
                        <ul className="list-disc list-inside pl-4 text-[#2e2e2e]/80">
                            <li>Provide personalized learning experiences</li>
                            <li>Send updates, newsletters, and service alerts</li>
                            <li>Track your learning progress</li>
                            <li>Process payments and subscriptions</li>
                            <li>Enhance the quality of our platform</li>
                        </ul>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">3. Sharing Your Information</h2>
                        <p className="text-[#2e2e2e]/80">
                            Lingimo will never sell or rent your personal data. We only share it with trusted third-party providers (like payment processors and email services) under strict confidentiality agreements for operational purposes only.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">4. Data Retention</h2>
                        <p className="text-[#2e2e2e]/80">
                            We retain your information for as long as necessary to provide our services and comply with legal obligations. You may request deletion of your account at any time by contacting us.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">5. Your Rights</h2>
                        <p className="text-[#2e2e2e]/80">
                            You have the right to:
                        </p>
                        <ul className="list-disc list-inside pl-4 text-[#2e2e2e]/80">
                            <li>Access your data</li>
                            <li>Request corrections or updates</li>
                            <li>Withdraw consent or delete your account</li>
                        </ul>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">6. Security</h2>
                        <p className="text-[#2e2e2e]/80">
                            We use industry-standard encryption, secure servers, and internal access controls to protect your data from unauthorized access or misuse.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">7. Cookies and Tracking</h2>
                        <p className="text-[#2e2e2e]/80">
                            We use cookies to remember your preferences and understand site usage. You can disable cookies in your browser settings, but some features may be affected.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">8. Changes to This Policy</h2>
                        <p className="text-[#2e2e2e]/80">
                            Lingimo reserves the right to update this policy. We will notify you of significant changes by email or on the site.
                        </p>

                        <h2 className="text-xl font-semibold text-[#7d72ff]">9. Contact Us</h2>
                        <p className="text-[#2e2e2e]/80">
                            If you have questions or concerns about your privacy, please contact us at:
                            <br />
                            <span className="block mt-1 font-medium text-[#7d72ff]">privacy@lingimo.com</span>
                        </p>

                        <p className="text-sm text-gray-500 mt-6">
                            Last updated: {new Date().toLocaleDateString()}
                        </p>
                    </div>
                </GlassPanel>
            </main>

            <GlassFooter />
        </div>
    )
}