import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import authOptions from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function POST(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { teacherId, startISO, endISO } = await req.json() as {
        teacherId: string
        startISO: string
        endISO: string
    }

    const start = new Date(startISO)
    const end = new Date(endISO)
    if (!(start instanceof Date) || isNaN(start.getTime()) ||
        !(end instanceof Date) || isNaN(end.getTime()) || end <= start) {
        return NextResponse.json({ error: "Invalid time range" }, { status: 400 })
    }

    // verify the slot exists and fully covers [start,end]
    const slot = await prisma.availability.findFirst({
        where: {
            teacherId,
            startTime: { lte: start },
            endTime:   { gte: end }
        },
        select: { id: true }
    })
    if (!slot) return NextResponse.json({ error: "Slot not available" }, { status: 400 })

    // remove the slot (pre-alpha simplification) then create lesson
    await prisma.availability.delete({ where: { id: slot.id } })
    const lesson = await prisma.lesson.create({
        data: {
            teacherId,
            studentId: session.user.id,
            startTime: start,
            endTime: end,
            status: 'UPCOMING'
        }
    })

    return NextResponse.json({ lesson })
}