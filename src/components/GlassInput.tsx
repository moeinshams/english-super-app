'use client'

import React from 'react'

type GlassInputProps = React.InputHTMLAttributes<HTMLInputElement> & {
    className?: string
}

/**
 * GlassInput
 * - Visuals unchanged (same styled-jsx).
 * - Forwards `type` (default: "text") so you can use `type="date"`, `number`, etc.
 * - Forwards any native input props (name, min, max, step, etc).
 */
export default function GlassInput({
                                       className = '',
                                       type = 'text',
                                       value,
                                       onChange,
                                       placeholder,
                                       ...rest
                                   }: GlassInputProps) {
    return (
        <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <input
                type={type}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                className={`glass-input ${className}`}
                {...rest}
            />
            <style jsx>{`
                .glass-input {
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

                .glass-input::placeholder {
                    color: #888;
                }

                .glass-input:focus {
                    outline: none;
                    border-color: #7d72ff;
                    background: rgba(255, 255, 255, 0.25);
                    box-shadow: 0 0 0 2px rgba(125, 114, 255, 0.3);
                }
            `}</style>
        </div>
    )
}