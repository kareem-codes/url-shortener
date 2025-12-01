"use client"

import { useTranslations } from "@/lib/i18n"

interface DashboardHeaderProps {
  children: React.ReactNode;
}

export function DashboardHeader({ children }: DashboardHeaderProps) {
  const t = useTranslations();

  return (
    <div className="flex flex-row items-center justify-between gap-3">
      <h2 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
        {t('dashboard.title')}
      </h2>
      {children}
    </div>
  );
}
