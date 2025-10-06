'use client'

import React from 'react'

type GlassButtonProps = {
    children: React.ReactNode
    onClick?: () => void
    className?: string
}

export default function GlassButton({ children, onClick, className = '' }: GlassButtonProps) {
    return (
        <button
            onClick={onClick}
            className={`glass-button ${className}`}
        >
            {children}
            <style jsx>{`
        .glass-button {
          all: unset;
          padding: 10px 22px;
          font-size: 16px;
          font-weight: 600;
          text-align: center;
          //color: #6458ff;
            color: #FFFFFF;
          background: rgba(125, 114, 255, 10.12);
          border: 1px solid rgba(125, 114, 255, 0.2);
          border-radius: 12px;
          box-shadow:
            inset 0 1px 1px rgba(255, 255, 255, 0.6),
            0 4px 12px rgba(125, 114, 255, 0.25);
          backdrop-filter: blur(8px);
          transition: all 0.25s ease;
          cursor: pointer;
        }

        .glass-button:hover {
          background: rgba(125, 114, 255, 0.3);
          color: white;
          box-shadow:
            inset 0 1px 2px rgba(255, 255, 255, 0.4),
            0 6px 18px rgba(125, 114, 255, 0.35);
        }

        .glass-button:active {
          transform: scale(0.97);
        }
      `}</style>
        </button>
    )
}