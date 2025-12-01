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
import { toast } from "sonner"
import { Checkbox } from "@/components/ui/checkbox"
import { useTranslations } from "@/lib/i18n"
import { Plus } from "lucide-react"

export function CreateLink() {
  const router = useRouter()
  const t = useTranslations()
  const [open, setOpen] = useState(false)
  const [title, setTitle] = useState("")
  const [url, setUrl] = useState("")
  const [slug, setSlug] = useState("")
  const [loading, setLoading] = useState(false)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [expiresAt, setExpiresAt] = useState("")
  const [password, setPassword] = useState("")
  const [maxClicks, setMaxClicks] = useState("")
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!title.trim()) {
      newErrors.title = t('link.linkTitleRequired')
    }

    if (!url) {
      newErrors.url = t('link.destinationUrlRequired')
    } else {
      try {
        new URL(url)
      } catch {
        newErrors.url = t('link.destinationUrlInvalid')
      }
    }

    if (slug && !/^[a-zA-Z0-9_-]+$/.test(slug)) {
      newErrors.slug = t('link.customSlugInvalid')
    }

    if (maxClicks && parseInt(maxClicks) < 1) {
      newErrors.maxClicks = t('link.maxClicksInvalid')
    }

    if (expiresAt) {
      const expDate = new Date(expiresAt)
      if (expDate < new Date()) {
        newErrors.expiresAt = t('link.expirationDateInvalid')
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      toast.error("Please fix the errors in the form")
      return
    }

    setLoading(true)

    try {
      const res = await fetch("/api/link/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          title: title.trim(),
          targetUrl: url, 
          slug,
          ...(expiresAt && { expiresAt: new Date(expiresAt).toISOString() }),
          ...(password && { password }),
          ...(maxClicks && { maxClicks: parseInt(maxClicks) }),
        }),
      })

      const data = await res.json()

      if (res.ok) {
        toast.success(t('link.linkCreated'), {
          description: t('link.linkCreatedDescription').replace('{url}', `${window.location.origin}/${data.slug}`),
        })
        setOpen(false)
        setTitle("")
        setUrl("")
        setSlug("")
        setExpiresAt("")
        setPassword("")
        setMaxClicks("")
        setShowAdvanced(false)
        setErrors({})
        router.refresh()
      } else {
        toast.error(data.message || t('link.linkCreateFailed'))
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
        <Button className="w-auto sm:w-auto">
          <Plus className="h-4 w-4" />
          <span className="hidden sm:inline ms-2">{t("dashboard.createNewLink")}</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[540px] max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>{t("link.createTitle")}</DialogTitle>
            <DialogDescription>{t("link.createDescription")}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                {t("link.linkTitle")}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setErrors((prev) => ({ ...prev, title: "" }));
                }}
                required
                placeholder={t("link.linkTitlePlaceholder")}
                className={errors.title ? "border-destructive" : ""}
              />
              {errors.title && (
                <p className="text-sm text-destructive">{errors.title}</p>
              )}
              {!errors.title && (
                <p className="text-xs text-muted-foreground">
                  {t("link.linkTitleHelp")}
                </p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="url">
                {t("link.destinationUrl")}{" "}
                <span className="text-destructive">*</span>
              </Label>
              <Input
                id="url"
                value={url}
                onChange={(e) => {
                  setUrl(e.target.value);
                  setErrors((prev) => ({ ...prev, url: "" }));
                }}
                required
                placeholder={t("link.destinationUrlPlaceholder")}
                type="url"
                className={errors.url ? "border-destructive" : ""}
              />
              {errors.url && (
                <p className="text-sm text-destructive">{errors.url}</p>
              )}
            </div>
            <div className="space-y-2">
              <Label htmlFor="slug">
                {t("link.customSlug")}{" "}
                <span className="text-xs text-muted-foreground">
                  {t("link.customSlugOptional")}
                </span>
              </Label>
              <Input
                id="slug"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setErrors((prev) => ({ ...prev, slug: "" }));
                }}
                placeholder={t("link.customSlugPlaceholder")}
                pattern="[a-zA-Z0-9_-]+"
                className={errors.slug ? "border-destructive" : ""}
              />
              {errors.slug && (
                <p className="text-sm text-destructive">{errors.slug}</p>
              )}
              {!errors.slug && (
                <p className="text-xs text-muted-foreground">
                  {t("link.customSlugHelp")}
                </p>
              )}
            </div>

            <div className="flex items-center space-x-2 pt-2">
              <Checkbox
                id="advanced"
                checked={showAdvanced}
                onCheckedChange={(checked) =>
                  setShowAdvanced(checked as boolean)
                }
              />
              <Label
                htmlFor="advanced"
                className="ps-2 text-sm font-medium cursor-pointer"
              >
                {t("link.showAdvanced")}
              </Label>
            </div>

            {showAdvanced && (
              <div className="space-y-4 pt-2 border-t">
                <div className="space-y-2">
                  <Label htmlFor="expires">{t("link.expirationDate")}</Label>
                  <Input
                    id="expires"
                    type="datetime-local"
                    value={expiresAt}
                    onChange={(e) => {
                      setExpiresAt(e.target.value);
                      setErrors((prev) => ({ ...prev, expiresAt: "" }));
                    }}
                    className={errors.expiresAt ? "border-destructive" : ""}
                  />
                  {errors.expiresAt && (
                    <p className="text-sm text-destructive">
                      {errors.expiresAt}
                    </p>
                  )}
                  {!errors.expiresAt && (
                    <p className="text-xs text-muted-foreground">
                      {t("link.expirationDateHelp")}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">
                    {t("link.passwordProtection")}
                  </Label>
                  <Input
                    id="password"
                    type="text"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={t("link.passwordPlaceholder")}
                  />
                  <p className="text-xs text-muted-foreground">
                    {t("link.passwordProtectionHelp")}
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxClicks">{t("link.maxClicks")}</Label>
                  <Input
                    id="maxClicks"
                    type="number"
                    value={maxClicks}
                    onChange={(e) => {
                      setMaxClicks(e.target.value);
                      setErrors((prev) => ({ ...prev, maxClicks: "" }));
                    }}
                    placeholder={t("link.maxClicksPlaceholder")}
                    min="1"
                    className={errors.maxClicks ? "border-destructive" : ""}
                  />
                  {errors.maxClicks && (
                    <p className="text-sm text-destructive">
                      {errors.maxClicks}
                    </p>
                  )}
                  {!errors.maxClicks && (
                    <p className="text-xs text-muted-foreground">
                      {t("link.maxClicksHelp")}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
          <DialogFooter>
            <Button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto"
            >
              {loading ? t("link.creating") : t("link.createLink")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
