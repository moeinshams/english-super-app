'use client'

import { useEffect, useState } from 'react'
import {
    Instagram,
    Facebook,
    Twitter,
    Mail
} from 'lucide-react'
import dictionary from '@/lib/lang'
import Link from 'next/link'

export default function GlassHeader() {
    const [lang, setLang] = useState<'en' | 'fa'>('en')

    useEffect(() => {
        const storedLang = localStorage.getItem('lang') as 'en' | 'fa' | null
        if (storedLang) {
            setLang(storedLang)
            document.documentElement.dir = storedLang === 'fa' ? 'rtl' : 'ltr'
            document.documentElement.lang = storedLang
        }
    }, [])

    const toggleLang = () => {
        const newLang = lang === 'en' ? 'fa' : 'en'
        setLang(newLang)
        localStorage.setItem('lang', newLang)
        document.documentElement.dir = newLang === 'fa' ? 'rtl' : 'ltr'
        document.documentElement.lang = newLang
    }

    const t = dictionary[lang]

    return (
        <header className="w-full h-[220px] px-12 flex items-center justify-between bg-[rgba(125,114,255,100)] border-b border-[rgba(25,114,255,100)] backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_6px_34px_rgba(125,114,255,11.25)]">
            {/* Left: Logo */}
            <Link href="/" className="p-1 rounded-xl bg-white/10 backdrop-blur-sm hover:opacity-90 transition">
                <img
                    src="/logo.png"
                    alt="Lingimo logo"
                    className="w-[300px] h-[300px] object-contain block overflow-hidden"
                    style={{ maxWidth: '400px', maxHeight: '400px' }}
                />
            </Link>

            {/* Middle: Navigation */}
            <nav className="hidden md:flex space-x-10 text-lg font-medium text-[#2e2e2e] drop-shadow-sm">
                <a href="#" className="hover:text-[#7d72ff] transition">{t.home}</a>
                <a href="#" className="hover:text-[#7d72ff] transition">{t.dashboard}</a>
                <a href="#" className="hover:text-[#7d72ff] transition">{t.courses}</a>
                <a href="#" className="hover:text-[#7d72ff] transition">{t.contact}</a>
            </nav>

            {/* Right: Social Icons + Language Switch */}
            <div className="flex items-center gap-4 text-[#7d72ff]/30">
                <a href="https://instagram.com" target="_blank" className="hover:text-[#7d72ff] transition duration-200">
                    <Instagram size={32} strokeWidth={0.5} />
                </a>
                <a href="https://facebook.com" target="_blank" className="hover:text-[#7d72ff] transition duration-200">
                    <Facebook size={32} strokeWidth={0.5} />
                </a>
                <a href="https://twitter.com" target="_blank" className="hover:text-[#7d72ff] transition duration-200">
                    <Twitter size={32} strokeWidth={0.5} />
                </a>
                <a href="mailto:contact@lingimo.com" className="hover:text-[#7d72ff] transition duration-200">
                    <Mail size={32} strokeWidth={0.5} />
                </a>

                {/* 🌐 Language Switcher */}
                <button
                    onClick={toggleLang}
                    className="ml-4 px-3 py-1 rounded-lg bg-white/10 backdrop-blur-sm text-sm hover:bg-white/20 transition text-[#2e2e2e]"
                >
                    {lang === 'en' ? '🇮🇷 فارسی' : '🇬🇧 English'}
                </button>
            </div>
        </header>
    )
}