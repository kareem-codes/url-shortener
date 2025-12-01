"use client"

import Link from "next/link"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useTranslations } from "@/lib/i18n"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Zap } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const t = useTranslations()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    })

    if (res?.error) {
      setError(t('errors.invalidCredentials'))
    } else {
      router.push("/dashboard")
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center  px-4 py-8">
      <div className="w-full max-w-md space-y-6 sm:space-y-8 bg-card text-card-foreground p-6 sm:p-8 rounded-lg shadow-md">
        <Link className="flex items-center justify-center" href="/">
          <Zap className="h-6 w-6 me-2" />
          <span className="font-bold text-xl">{t("common.appName")}</span>
        </Link>
        <div className="text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            {t("auth.signIn")}
          </h2>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
            {t("auth.or")}{" "}
            <Link
              href="/signup"
              className="font-medium text-primary hover:text-primary/90"
            >
              {t("auth.createAccount")}
            </Link>
          </p>
        </div>
        <form
          className="mt-6 sm:mt-8 space-y-4 sm:space-y-6"
          onSubmit={handleSubmit}
        >
          <div className="space-y-4">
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
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1"
              />
            </div>
          </div>

          {error && <div className="text-red-500 text-sm">{error}</div>}

          <Button type="submit" className="w-full">
            {t("auth.signInButton")}
          </Button>
        </form>
      </div>
    </div>
  );
}
