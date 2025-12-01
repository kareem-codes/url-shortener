import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"

export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const link = await prisma.link.findUnique({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    })

    if (!link) {
      return NextResponse.json({ message: "Link not found" }, { status: 404 })
    }

    await prisma.link.delete({
      where: {
        id: params.id,
      },
    })

    return NextResponse.json({ message: "Link deleted successfully" }, { status: 200 })
  } catch (error) {
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 })
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  const session = await getServerSession(authOptions)

  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 })
  }

  try {
    const { title, targetUrl, slug, password } = await req.json()

    const link = await prisma.link.findUnique({
      where: {
        id: params.id,
        userId: session.user.id,
      },
    })

    if (!link) {
      return NextResponse.json({ message: "Link not found" }, { status: 404 })
    }

    if (slug && slug !== link.slug) {
      const existingLink = await prisma.link.findUnique({
        where: { slug },
      })

      if (existingLink) {
        return NextResponse.json({ message: "Slug already in use" }, { status: 400 })
      }
    }

    let hashedPassword = undefined;
    if (password) {
      hashedPassword = await bcrypt.hash(password, 10);
    } else if (password === null) {
      hashedPassword = null;
    }

    const updatedLink = await prisma.link.update({
      where: {
        id: params.id,
      },
      data: {
        ...(title && { title }),
        ...(targetUrl && { targetUrl }),
        ...(slug && { slug }),
        ...(password !== undefined && { password: hashedPassword }),
      },
    })

    return NextResponse.json(updatedLink, { status: 200 })
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: "Something went wrong" }, { status: 500 })
  }
}
