"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"
import { Edit } from "lucide-react"
import { toast } from "sonner"
import { useTranslations } from "@/lib/i18n"

interface LinkItem {
  id: string
  title: string
  targetUrl: string
  slug: string
}

export function EditLinkDialog({ link }: { link: LinkItem }) {
  const router = useRouter()
  const t = useTranslations()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState(link.title)
  const [url, setUrl] = useState(link.targetUrl)
  const [slug, setSlug] = useState(link.slug)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch(`/api/link/${link.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, targetUrl: url, slug }),
      })

      if (res.ok) {
        toast.success(t('link.linkUpdated'))
        setOpen(false)
        router.refresh()
      } else {
        const data = await res.json()
        toast.error(data.message || t('link.linkUpdateFailed'))
      }
    } catch (error) {
      toast.error(t('errors.generic'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="icon" className="h-8 w-8" title={t('link.editTitle')}>
          <Edit className="h-4 w-4" />
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[480px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t('link.editTitle')}</DialogTitle>
            <DialogDescription>
              {t('link.editDescription')}
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                {t('link.linkTitle')} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                placeholder={t('link.linkTitlePlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="url">
                {t('link.destinationUrl')} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="url"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                placeholder={t('link.destinationUrlPlaceholder')}
                type="url"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">
                {t('link.customSlug')} <span className="text-destructive">*</span>
              </Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                placeholder={t('link.customSlugPlaceholder')}
                required
                pattern="[a-zA-Z0-9_-]+"
                title={t('link.customSlugInvalid')}
              />
              <p className="text-xs text-muted-foreground">
                {t('link.customSlugCurrent').replace('/{slug}', '')}
                <span dir="ltr">/{link.slug}</span>
              </p>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit" disabled={loading} className="w-full sm:w-auto">
              {loading ? t('link.updating') : t('link.updateLink')}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
