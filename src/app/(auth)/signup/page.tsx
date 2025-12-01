"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useTranslations } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { Zap } from "lucide-react";

export default function SignupPage() {
  const router = useRouter()
  const t = useTranslations()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password }),
      })

      if (res.ok) {
        router.push("/login")
      } else {
        const data = await res.json()
        setError(data.message || t('errors.generic'))
      }
    } catch (err) {
      setError(t('errors.generic'))
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center  px-4 py-8">
      <div className="w-full max-w-md space-y-6 sm:space-y-8  bg-card text-card-foreground p-6 sm:p-8 rounded-lg shadow-md">
        <Link className="flex items-center justify-center" href="/">
          <Zap className="h-6 w-6 me-2" />
          <span className="font-bold text-xl">{t("common.appName")}</span>
        </Link>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {t("auth.createAccountTitle")}
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {t("auth.or")}{" "}
            <Link
              href="/login"
              className="font-medium text-primary hover:text-primary/90"
            >
              {t("auth.signInExisting")}
            </Link>
          </p>
        </div>
        <form
          className="mt-6 sm:mt-8 space-y-4 sm:space-y-6"
          onSubmit={handleSubmit}
        >
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">{t("auth.name")}</Label>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="email">{t("auth.email")}</Label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1"
              />
            </div>
            <div>
              <Label htmlFor="password">{t("auth.password")}</Label>
              <Input
                id="password"
                name="password"
                type="password"
                autoComplete="new-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <Button type="submit" className="w-full">
            {t("auth.signUpButton")}
          </Button>
        </form>
      </div>
    </div>
  );
}
