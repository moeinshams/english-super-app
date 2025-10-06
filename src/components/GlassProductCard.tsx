// src/components/GlassProductCard.tsx
'use client'

import Link from 'next/link'

export default function GlassProductCard({
                                             image,
                                             title,
                                             description,
                                             price,
                                             link
                                         }: {
    image: string
    title: string
    description: string
    price: string
    link: string
}) {
    return (
        <div className="overflow-hidden bg-[rgba(125,114,255,0.06)] backdrop-blur-md shadow-[0_2px_12px_rgba(125,114,255,0.15)]">
            <div className="overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-48 object-cover object-center transition-transform duration-500 ease-in-out hover:scale-105 hover:rotate-1"
                />
            </div>
            <div className="p-4 flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-[#2e2e2e]">{title}</h3>
                <p className="text-sm text-[#2e2e2e]/70">{description}</p>
                <div className="mt-2 flex items-center justify-between">
                    <span className="text-[#7d72ff] font-bold text-base">{price}</span>
                    <Link
                        href={link}
                        className="text-sm bg-[#7d72ff]/90 hover:bg-[#7d72ff] text-white px-4 py-1 rounded-xl transition"
                    >
                        View
                    </Link>
                </div>
            </div>
        </div>
    )
}