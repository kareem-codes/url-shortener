import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { nanoid } from "nanoid"
import bcrypt from "bcryptjs"

export async function POST(req: Request) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const { title, targetUrl, slug, expiresAt, password, maxClicks } = await req.json()

    if (!title || !targetUrl) {
      return NextResponse.json({ message: "Title and target URL are required" }, { status: 400 })
    }

    let finalSlug = slug

    if (!finalSlug) {
      finalSlug = nanoid(6)
    }

    const existingLink = await prisma.link.findUnique({
      where: {
        slug: finalSlug,
      },
    })

    if (existingLink) {
      return NextResponse.json({ message: "Slug already in use" }, { status: 400 })
    }

    const hashedPassword = password ? await bcrypt.hash(password, 10) : null

    const link = await prisma.link.create({
      data: {
        title,
        targetUrl,
        slug: finalSlug,
        userId: session.user.id,
        ...(expiresAt && { expiresAt: new Date(expiresAt) }),
        ...(hashedPassword && { password: hashedPassword }),
        ...(maxClicks && { maxClicks: parseInt(maxClicks) }),
      },
    })

    return NextResponse.json(link, { status: 201 })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 })
  }
}
