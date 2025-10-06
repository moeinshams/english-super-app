import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import authOptions from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function GET() {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const me = await prisma.user.findUnique({
        where: { id: session.user.id },
        select: { id: true, role: true }
    })
    if (!me) return NextResponse.json({ error: "User not found" }, { status: 404 })

    const now = new Date()
    const in60d = new Date(now.getTime() + 60 * 24 * 60 * 60 * 1000)

    if (me.role === "TEACHER") {
        const lessons = await prisma.lesson.findMany({
            where: { teacherId: me.id, startTime: { gte: now, lte: in60d } },
            orderBy: { startTime: "asc" },
            select: {
                id: true, startTime: true, endTime: true, status: true,
                student: { select: { name: true } }
            }
        })
        return NextResponse.json({ role: "TEACHER", lessons })
    }

    // default: student
    const lessons = await prisma.lesson.findMany({
        where: { studentId: me.id, startTime: { gte: now, lte: in60d } },
        orderBy: { startTime: "asc" },
        select: {
            id: true, startTime: true, endTime: true, status: true,
            teacher: { select: { name: true } }
        }
    })
    return NextResponse.json({ role: "STUDENT", lessons })
}