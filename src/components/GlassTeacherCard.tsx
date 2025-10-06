'use client'

import { Star } from 'lucide-react'
import '@/app/globals.css' // Ensure this path matches your project

export default function GlassTeacherCard({
                                             name,
                                             image,
                                             rating,
                                             reviews,
                                             specialties
                                         }: {
    name: string
    image: string
    rating: number
    reviews: number
    specialties: string[]
}) {
    return (
        <div className="teacher-card">
            <div className="teacher-img-container">
                <img src={image} alt={name} />
            </div>

            <div className="text-center mt-4">
                <h3 className="text-lg font-bold text-[#2e2e2e]">{name}</h3>
                <div className="flex items-center justify-center gap-1 text-sm text-[#7d72ff] mt-1">
                    <Star size={16} fill="#7d72ff" strokeWidth={0.5} />
                    {rating} ({reviews} reviews)
                </div>
                <div className="mt-2 text-sm text-[#2e2e2e]/70">
                    {specialties.join(' • ')}
                </div>
            </div>
        </div>
    )
}