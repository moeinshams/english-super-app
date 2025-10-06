import { NextResponse } from "next/server"
import prisma from "@/lib/prisma"

export async function GET() {
    const teachers = await prisma.user.findMany({
        where: { role: 'TEACHER' },
        select: { id: true, name: true }
    })
    return NextResponse.json({ teachers })
}