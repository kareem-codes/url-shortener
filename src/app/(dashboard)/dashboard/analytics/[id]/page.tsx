import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { prisma } from "@/lib/prisma"
import { AnalyticsCharts } from "@/components/analytics-charts"
import { Suspense } from "react"
import { AnalyticsSkeleton } from "@/components/analytics-skeleton"

async function AnalyticsContent({ params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions)

  if (!session) {
    redirect("/login")
  }

  const link = await prisma.link.findUnique({
    where: {
      id: params.id,
      userId: session.user.id,
    },
    select: {
      id: true,
      title: true,
      slug: true,
      visits: true,
    },
  })

  if (!link) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <h1 className="text-2xl font-bold mb-2">Link not found</h1>
        <p className="text-muted-foreground">This link doesn't exist or you don't have access to it.</p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight truncate">{link.title}</h2>
        <p className="text-sm sm:text-base text-muted-foreground font-mono truncate">Analytics for /{link.slug}</p>
      </div>
      <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
        <AnalyticsCharts visits={link.visits} />
      </div>
    </div>
  )
}

export default async function AnalyticsPage({ params }: { params: { id: string } }) {
  return (
    <Suspense fallback={<AnalyticsSkeleton />}>
      <AnalyticsContent params={params} />
    </Suspense>
  )
}
