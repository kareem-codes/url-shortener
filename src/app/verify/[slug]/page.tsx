"use client"

import { useState } from "react"
import { useParams, useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Lock } from "lucide-react"
import { toast } from "sonner"
import { useTranslations } from "@/lib/i18n"

import Link from "next/link";
import { Zap } from "lucide-react";

export default function VerifyPasswordPage() {
  const params = useParams()
  const router = useRouter()
  const t = useTranslations()
  const slug = params.slug as string
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const res = await fetch(`/api/link/verify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ slug, password }),
      })

      const data = await res.json()

      if (res.ok) {
        window.location.href = data.targetUrl
      } else {
        toast.error(data.message || t('errors.generic'))
        setPassword("")
      }
    } catch (error) {
      toast.error(t('errors.generic'))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-4  ">
      <Card className="w-full max-w-md">
        <Link className="flex items-center justify-center py-6" href="/">
          <Zap className="h-6 w-6 me-2" />
          <span className="font-bold text-xl">{t("common.appName")}</span>
        </Link>
        <CardHeader className="text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
            <Lock className="h-6 w-6 text-primary" />
          </div>
          <CardTitle>{t("password.protected")}</CardTitle>
          <CardDescription>{t("password.currentlyProtected")}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">{t("auth.password")}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t("password.enterPassword")}
                required
                autoFocus
              />
            </div>
            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? t("common.loading") : t("common.next")}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
