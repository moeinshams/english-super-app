'use client'

import React from 'react'

type GlassSelectProps = {
    value: string
    onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
    options: { value: string; label: string }[]
}

export default function GlassSelect({ value, onChange, options }: GlassSelectProps) {
    return (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <select value={value} onChange={onChange} className="glass-select">
                {options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
            <style jsx>{`
                .glass-select {
                    width: 100%;
                    max-width: 280px;
                    padding: 10px 16px;
                    font-size: 15px;
                    font-weight: 500;
                    color: #2e2e2e;
                    border: 1px solid rgba(125, 114, 255, 0.2);
                    background: rgba(255, 255, 255, 0.15);
                    border-radius: 12px;
                    backdrop-filter: blur(10px);
                    box-shadow: inset 0 1px 2px rgba(255, 255, 255, 0.4);
                    transition: all 0.2s ease;
                }

                .glass-select:focus {
                    outline: none;
                    border-color: #7d72ff;
                    background: rgba(255, 255, 255, 0.25);
                    box-shadow: 0 0 0 2px rgba(125, 114, 255, 0.3);
                }
            `}</style>
        </div>
    )
}