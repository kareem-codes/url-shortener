"use client";

import Link from "next/link";
import { useTranslations } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { LanguageSwitcher } from "@/components/language-switcher";
import { Zap } from "lucide-react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b bg-card text-card-foreground">
        <div className="flex h-16 items-center px-4 md:px-6">
          <Link className="flex items-center justify-center" href="/dashboard">
            <Zap className="h-5 w-5 sm:h-6 sm:w-6 me-2" />
            <span className="font-bold text-lg sm:text-xl">
              {t("common.appName")}
            </span>
          </Link>
          <div className="ms-auto flex items-center space-x-2">
            <UserNav />
          </div>
        </div>
      </header>
      <div className="flex-1 space-y-4 p-4 sm:p-6 md:p-8 pt-4 sm:pt-6 bg-muted/30">
        {children}
      </div>
    </div>
  );
}
