import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { CreateLink } from "@/components/create-link"
import { DashboardLinks } from "@/components/dashboard-links"
import { Suspense } from "react"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { DashboardStats } from "@/components/dashboard-stats"
import { DashboardHeader } from "@/components/dashboard-header"

async function DashboardContent({
  searchParams,
}: {
  searchParams: { search?: string; sort?: string; page?: string }
}) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const page = parseInt(searchParams.page || "1")
  const perPage = 9
  const skip = (page - 1) * perPage

  const where = {
    userId: session.user.id,
    ...(searchParams.search && {
      OR: [
        { title: { contains: searchParams.search } },
        { targetUrl: { contains: searchParams.search } },
        { slug: { contains: searchParams.search } },
      ],
    }),
  }

  const orderBy = searchParams.sort === "clicks" 
    ? { currentClicks: "desc" as const }
    : searchParams.sort === "oldest"
    ? { createdAt: "asc" as const }
    : { createdAt: "desc" as const }

  const [links, totalLinks] = await Promise.all([
    prisma.link.findMany({
      where,
      orderBy,
      skip,
      take: perPage,
      select: {
        id: true,
        title: true,
        targetUrl: true,
        slug: true,
        createdAt: true,
        currentClicks: true,
        expiresAt: true,
        password: true,
        maxClicks: true,
        _count: {
          select: { visits: true },
        },
      },
    }),
    prisma.link.count({ where }),
  ])

  const totalPages = Math.ceil(totalLinks / perPage)

  const totalClicks = await prisma.visit.count({
    where: {
      link: {
        userId: session.user.id,
      },
    },
  })

  const avgClicksPerLink = totalLinks > 0 ? (totalClicks / totalLinks).toFixed(1) : 0

  const last7Days = new Date()
  last7Days.setDate(last7Days.getDate() - 7)

  const recentClicks = await prisma.visit.count({
    where: {
      link: {
        userId: session.user.id,
      },
      timestamp: {
        gte: last7Days,
      },
    },
  })

  return (
    <div className="space-y-3 sm:space-y-4">
      <DashboardHeader>
        <CreateLink />
      </DashboardHeader>

      <DashboardStats 
        totalLinks={totalLinks}
        totalClicks={totalClicks}
        recentClicks={recentClicks}
        avgClicksPerLink={avgClicksPerLink}
      />

      <DashboardLinks 
        links={links} 
        currentPage={page}
        totalPages={totalPages}
        searchParams={searchParams}
      />
    </div>
  )
}

export default async function DashboardPage({
  searchParams,
}: {
  searchParams: { search?: string; sort?: string; page?: string }
}) {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent searchParams={searchParams} />
    </Suspense>
  )
}
