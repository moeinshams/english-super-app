'use client'

import { useState, useEffect } from 'react'

export default function GlassCarousel({
                                          images = []
                                      }: {
    images: string[]
}) {
    const [currentIndex, setCurrentIndex] = useState(0)

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % images.length)
        }, 3000)
        return () => clearInterval(interval)
    }, [images.length])

    return (
        <div className="relative mx-auto w-full max-w-5xl h-[500px] rounded-3xl overflow-hidden shadow-lg bg-white/5 backdrop-blur-md border border-[#7d72ff]/30">
            {images.map((src, index) => (
                <img
                    key={index}
                    src={src}
                    alt={`Carousel image ${index + 1}`}
                    className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 ${
                        index === currentIndex ? 'opacity-100' : 'opacity-0'
                    }`}
                />
            ))}
        </div>
    )
}