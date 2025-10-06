import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import authOptions from "@/lib/auth"
import prisma from "@/lib/prisma"

export async function POST(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { id } = await req.json() as { id: string }
    // Ensure slot belongs to the teacher
    await prisma.availability.deleteMany({
        where: { id, teacherId: session.user.id }
    })
    return NextResponse.json({ ok: true })
}