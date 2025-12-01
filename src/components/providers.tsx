"use client"

import { SessionProvider } from "next-auth/react"
import { Toaster } from "sonner"
import { ThemeProvider } from "@/components/theme-provider"
import { LocaleProvider } from "@/lib/i18n"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider defaultTheme="system" storageKey="theme">
        <LocaleProvider>
          {children}
          <Toaster position="top-right" richColors />
        </LocaleProvider>
      </ThemeProvider>
    </SessionProvider>
  )
}
