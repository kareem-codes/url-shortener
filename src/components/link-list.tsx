"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, BarChart2, Trash2, QrCode, Copy, Edit } from "lucide-react"
import Link from "next/link"
import { QRCodeSVG } from "qrcode.react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { EditLinkDialog } from "@/components/edit-link-dialog"

interface LinkItem {
  id: string
  targetUrl: string
  slug: string
  createdAt: Date
  _count: {
    visits: number
  }
}

export function LinkList({ links }: { links: LinkItem[] }) {
  const router = useRouter()
  const [deleting, setDeleting] = useState<string | null>(null)

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this link?")) return

    setDeleting(id)
    try {
      const res = await fetch(`/api/link/${id}`, {
        method: "DELETE",
      })

      if (res.ok) {
        toast.success("Link deleted successfully")
        router.refresh()
      } else {
        toast.error("Failed to delete link")
      }
    } catch (error) {
      toast.error("An error occurred")
    } finally {
      setDeleting(null)
    }
  }

  const handleCopy = (slug: string) => {
    const url = `${window.location.origin}/${slug}`
    navigator.clipboard.writeText(url)
    toast.success("Link copied to clipboard!")
  }

  if (links.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No links created yet</CardTitle>
          <CardDescription>Create your first link to get started.</CardDescription>
        </CardHeader>
      </Card>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {links.map((link) => (
        <Card key={link.id}>
          <CardHeader className="pb-2">
            <CardTitle className="text-lg font-medium truncate flex items-center justify-between" title={link.slug}>
              <span>/{link.slug}</span>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => handleCopy(link.slug)}
                className="h-8 w-8"
              >
                <Copy className="h-4 w-4" />
              </Button>
            </CardTitle>
            <CardDescription className="truncate" title={link.targetUrl}>
              {link.targetUrl}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mt-2">
              <div className="text-2xl font-bold">{link._count.visits} clicks</div>
              <div className="flex space-x-1">
                <Button variant="ghost" size="icon" asChild>
                  <Link href={`/${link.slug}`} target="_blank">
                    <ExternalLink className="h-4 w-4" />
                  </Link>
                </Button>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <QrCode className="h-4 w-4" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md flex flex-col items-center">
                    <DialogHeader>
                      <DialogTitle>QR Code</DialogTitle>
                    </DialogHeader>
                    <div className="p-4 bg-white rounded-lg">
                      <QRCodeSVG value={`${process.env.NEXT_PUBLIC_APP_URL || window.location.origin}/${link.slug}`} size={200} />
                    </div>
                  </DialogContent>
                </Dialog>
                <Button variant="ghost" size="icon" asChild>
                  <Link href={`/dashboard/analytics/${link.id}`}>
                    <BarChart2 className="h-4 w-4" />
                  </Link>
                </Button>
                <EditLinkDialog link={link} />
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => handleDelete(link.id)}
                  disabled={deleting === link.id}
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
