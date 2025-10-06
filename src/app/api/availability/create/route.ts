import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import authOptions from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function POST(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const me = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { role: true }
    })
    if (me?.role !== "TEACHER") {
        return NextResponse.json({ error: "Only teachers can create availability" }, { status: 403 })
    }

    const { startISO, endISO } = await req.json() as { startISO: string; endISO: string }
    const start = new Date(startISO)
    const end = new Date(endISO)
    if (!(start instanceof Date) || isNaN(start.getTime()) ||
        !(end instanceof Date) || isNaN(end.getTime()) || end <= start) {
        return NextResponse.json({ error: "Invalid time range" }, { status: 400 })
    }
    const now = new Date()
    if (start < now) {
        return NextResponse.json({ error: "Start must be in the future" }, { status: 400 })
    }

    const overlap = await prisma.availability.findFirst({
        where: {
            teacherId: session.user.id,
            NOT: [{ endTime: { lte: start } }, { startTime: { gte: end } }]
        }
    })
    if (overlap) return NextResponse.json({ error: "Overlaps existing slot" }, { status: 400 })

    const slot = await prisma.availability.create({
        data: { teacherId: session.user.id, startTime: start, endTime: end }
    })

    return NextResponse.json({ slot })
}