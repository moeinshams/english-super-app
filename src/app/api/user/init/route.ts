import { NextResponse } from "next/server"
import { getServerSession } from "next-auth"
import authOptions from "@/lib/auth";
import prisma from "@/lib/prisma"
import { Role } from "@prisma/client"

function parseISODate(yyyyMMdd?: string): Date | null {
    if (!yyyyMMdd) return null
    if (!/^\d{4}-\d{2}-\d{2}$/.test(yyyyMMdd)) return null
    const d = new Date(`${yyyyMMdd}T00:00:00.000Z`)
    return isNaN(d.getTime()) ? null : d
}

function jsonError(message: string, status = 400) {
    return NextResponse.json({ error: message }, { status })
}

export async function POST(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session?.user) return jsonError("Unauthorized", 401)

    const email = session.user.email
    if (!email) return jsonError("No email on session. Please sign in again.")

    const body = (await req.json()) as Partial<{
        role: Role
        name: string
        gender: string
        dateOfBirth: string
    }>

    if (!body.role || !["STUDENT", "TEACHER", "ADMIN"].includes(body.role)) {
        return jsonError("Invalid role value.")
    }
    if (!body.name || !body.name.trim()) {
        return jsonError("Full name is required.")
    }

    const dob = body.dateOfBirth ? parseISODate(body.dateOfBirth) : null
    if (body.dateOfBirth && !dob) {
        return jsonError("Invalid date format. Use YYYY-MM-DD.")
    }

    try {
        await prisma.user.upsert({
            where: { email },
            update: {
                role: body.role,
                name: body.name.trim(),
                gender: body.gender || null,
                dateOfBirth: dob,
            },
            create: {
                email,
                role: body.role,
                name: body.name.trim(),
                gender: body.gender || null,
                dateOfBirth: dob,
            },
        })
        return NextResponse.json({ ok: true })
    } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : "Failed to save profile"
        console.error("user/init error:", msg, e)
        return NextResponse.json({ error: msg }, { status: 500 })
    }
}