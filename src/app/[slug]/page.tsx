import { prisma } from "@/lib/prisma"
import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { parseUserAgent, getCountryFromIP } from "@/lib/analytics"

export default async function RedirectPage({ params }: { params: { slug: string } }) {
  const slug = params.slug

  const link = await prisma.link.findUnique({
    where: {
      slug,
    },
  })

  if (!link) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-destructive">
              <circle cx="12" cy="12" r="10"/>
              <line x1="12" y1="8" x2="12" y2="12"/>
              <line x1="12" y1="16" x2="12.01" y2="16"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold">404 - Link Not Found</h1>
          <p className="text-muted-foreground">This short link does not exist or has been deleted.</p>
          <div className="pt-4">
            <a href="/" className="text-primary hover:underline font-medium">
              Go to homepage
            </a>
          </div>
        </div>
      </div>
    )
  }

  if (link.password) {
    redirect(`/verify/${slug}`)
  }

  if (link.expiresAt && new Date(link.expiresAt) < new Date()) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-100 dark:bg-orange-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-orange-600 dark:text-orange-400">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold">Link Expired</h1>
          <p className="text-muted-foreground">This link expired on {new Date(link.expiresAt).toLocaleDateString()} and is no longer active.</p>
          <div className="pt-4">
            <a href="/" className="text-primary hover:underline font-medium">
              Go to homepage
            </a>
          </div>
        </div>
      </div>
    )
  }

  if (link.maxClicks && link.currentClicks >= link.maxClicks) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center p-4">
        <div className="text-center space-y-4 max-w-md">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-purple-100 dark:bg-purple-900">
            <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-purple-600 dark:text-purple-400">
              <path d="M12 2v20M2 12h20"/>
            </svg>
          </div>
          <h1 className="text-3xl font-bold">Link Limit Reached</h1>
          <p className="text-muted-foreground">This link has reached its maximum of {link.maxClicks} clicks and is no longer accessible.</p>
          <div className="pt-4">
            <a href="/" className="text-primary hover:underline font-medium">
              Go to homepage
            </a>
          </div>
        </div>
      </div>
    )
  }

  const headersList = headers()
  const userAgent = headersList.get("user-agent") || "unknown"
  const referer = headersList.get("referer") || "direct"
  const ip = headersList.get("x-forwarded-for") || headersList.get("x-real-ip") || "unknown"

  const { browser, device } = parseUserAgent(userAgent)
  const country = await getCountryFromIP(ip, headersList)

  await prisma.visit.create({
    data: {
      linkId: link.id,
      browser,
      device,
      country,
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

  redirect(link.targetUrl)
}
