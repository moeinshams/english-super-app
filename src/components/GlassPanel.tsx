'use client'

export default function GlassPanel({
                                       children,
                                       className = ''
                                   }: {
    children: React.ReactNode
    className?: string
}) {
    return (
        <div
            className={`rounded-2xl bg-white/10 backdrop-blur-xl p-6 shadow-[0_8px_32px_rgba(125,114,255,0.12)] hover:shadow-[0_12px_40px_rgba(125,114,255,0.18)] transition-all duration-300 ease-out ${className}`}
        >
            {children}
        </div>
    )
}