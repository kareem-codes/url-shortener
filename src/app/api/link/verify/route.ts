import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { parseUserAgent } from "@/lib/analytics"
import { headers } from "next/headers"

export async function POST(req: Request) {
  try {
    const { slug, password } = await req.json()

    if (!slug || !password) {
      return NextResponse.json(
        { message: "Slug and password are required" },
        { status: 400 }
      )
    }

    const link = await prisma.link.findUnique({
      where: { slug },
    })

    if (!link) {
      return NextResponse.json(
        { message: "Link not found" },
        { status: 404 }
      )
    }

    if (!link.password) {
      return NextResponse.json(
        { message: "This link is not password protected" },
        { status: 400 }
      )
    }

    if (link.expiresAt && new Date(link.expiresAt) < new Date()) {
      return NextResponse.json(
        { message: "This link has expired" },
        { status: 410 }
      )
    }

    if (link.maxClicks && link.currentClicks >= link.maxClicks) {
      return NextResponse.json(
        { message: "This link has reached its maximum number of clicks" },
        { status: 410 }
      )
    }

    const isPasswordValid = await bcrypt.compare(password, link.password)

    if (!isPasswordValid) {
      return NextResponse.json(
        { message: "Incorrect password" },
        { status: 401 }
      )
    }

    const headersList = headers()
    const userAgent = headersList.get("user-agent") || "unknown"
    const referer = headersList.get("referer") || "direct"
    const ip = headersList.get("x-forwarded-for") || "unknown"

    const { browser, device } = parseUserAgent(userAgent)

    await prisma.visit.create({
      data: {
        linkId: link.id,
        browser,
        device,
        referrer: referer,
        ip: ip,
      },
    })

    await prisma.link.update({
      where: { id: link.id },
      data: {
        currentClicks: {
          increment: 1,
        },
      },
    })

    return NextResponse.json(
      { targetUrl: link.targetUrl },
      { status: 200 }
    )
  } catch (error) {
    console.error("Password verification error:", error)
    return NextResponse.json(
      { message: "Something went wrong" },
      { status: 500 }
    )
  }
}
