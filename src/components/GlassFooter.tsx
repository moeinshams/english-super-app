'use client';

import { useEffect, useState } from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';
import dictionary from '@/lib/lang';

export default function GlassFooter() {
    const [lang, setLang] = useState<'en' | 'fa'>('en');

    useEffect(() => {
        const storedLang = localStorage.getItem('lang') as 'en' | 'fa' | null;
        if (storedLang === 'fa' || storedLang === 'en') {
            setLang(storedLang);
        }
    }, []);

    const t = dictionary[lang];

    return (
        <footer className="w-full px-12 py-14 mt-20 bg-[rgba(125,114,255,10.12)] border-t border-[rgba(125,114,255,0.2)] backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),0_-6px_24px_rgba(125,114,255,0.25)] text-[#2e2e2e] text-sm">
            <div className="max-w-screen-xl mx-auto grid [grid-template-columns:1fr_1fr] gap-12 items-start">
                {/* Left Column */}
                <div className="flex flex-col gap-10">
                    <div>
                        <h4 className="text-[#7d72ff] font-bold mb-2">{t.about}</h4>
                        <p>{t.aboutText}</p>
                    </div>

                    <div>
                        <h4 className="text-[#7d72ff] font-bold mb-2">{t.quickLinks}</h4>
                        <ul className="space-y-1">
                            <li><a href="#" className="hover:text-[#ffffff]">{t.courses}</a></li>
                            <li><a href="#" className="hover:text-[#ffffff]">{t.liveSessions}</a></li>
                            <li><a href="#" className="hover:text-[#ffffff]">{t.pricing}</a></li>
                            <li><a href="#" className="hover:text-[#ffffff]">{t.helpCenter}</a></li>
                        </ul>
                    </div>
                </div>

                {/* Right Column */}
                <div className="flex flex-col gap-10 items-end text-right">
                    <div>
                        <h4 className="text-[#7d72ff] font-bold mb-2">{t.stayConnected}</h4>
                        <div className="flex gap-5 text-[#7d72ff]/30">
                            <a
                                href="https://instagram.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[#7d72ff] transition"
                            >
                                <Instagram size={20} strokeWidth={0.5} />
                            </a>
                            <a
                                href="https://facebook.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[#7d72ff] transition"
                            >
                                <Facebook size={20} strokeWidth={0.5} />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:text-[#7d72ff] transition"
                            >
                                <Twitter size={20} strokeWidth={0.5} />
                            </a>
                            <a
                                href="mailto:contact@lingimo.com"
                                className="hover:text-[#7d72ff] transition"
                            >
                                <Mail size={20} strokeWidth={0.5} />
                            </a>
                        </div>
                    </div>

                    <div className="text-sm text-[#2e2e2e]/60">
                        {t.emailUs}{' '}
                        <a
                            href="mailto:contact@lingimo.com"
                            className="text-[#7d72ff] hover:underline"
                        >
                            contact@lingimo.com
                        </a>
                    </div>
                </div>
            </div>

            <div className="text-center mt-12 text-xs text-gray-500">
                © {new Date().getFullYear()} Lingimo. {t.rightsReserved}
            </div>
        </footer>
    );
}