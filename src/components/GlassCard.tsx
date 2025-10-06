'use client'

import React from 'react'

export default function GlassCard({
                                      children,
                                      className = '',
                                  }: {
    children: React.ReactNode
    className?: string
}) {
    return (
        <div className={`glass-card ${className}`}>
            {children}
            <style jsx>{`
        .glass-card {
          background: rgba(255, 255, 255, 0.4);
          border: 1px solid rgba(200, 200, 200, 0.35);
          border-radius: 16px;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.04);
          padding: 24px;
          backdrop-filter: blur(12px);
        }
      `}</style>
        </div>
    )
}