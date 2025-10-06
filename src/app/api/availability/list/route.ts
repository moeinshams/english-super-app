import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import authOptions from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET(req: Request) {
    const url = new URL(req.url)
    let teacherId = url.searchParams.get("teacherId") || undefined

    // If teacherId not provided, allow teachers to view their own slots
    if (!teacherId) {
        const session = await getServerSession(authOptions)
        if (session?.user?.id) {
            const me = await prisma.user.findUnique({
                where: { id: session.user.id },
                select: { role: true }
            })
            if (me?.role === "TEACHER") {
                teacherId = session.user.id
            }
        }
    }

    if (!teacherId) {
        return NextResponse.json({ error: "teacherId is required (or be signed in as a teacher)" }, { status: 400 })
    }

    const now = new Date()
    const slots = await prisma.availability.findMany({
        where: {
            teacherId,
            startTime: { gte: now },
        },
        orderBy: { startTime: "asc" },
        select: { id: true, startTime: true, endTime: true },
    })

    return NextResponse.json({ slots })
}