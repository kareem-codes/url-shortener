"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Link2, MousePointerClick, TrendingUp } from "lucide-react"
import { useTranslations } from "@/lib/i18n"

interface DashboardStatsProps {
  totalLinks: number;
  totalClicks: number;
  recentClicks: number;
  avgClicksPerLink: number | string;
}

export function DashboardStats({ totalLinks, totalClicks, recentClicks, avgClicksPerLink }: DashboardStatsProps) {
  const t = useTranslations();

  return (
    <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-4 pt-4 sm:px-6 sm:pt-6">
          <CardTitle className="text-sm font-medium">{t('dashboard.totalLinks')}</CardTitle>
          <Link2 className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="text-2xl font-bold">{totalLinks}</div>
          <p className="text-xs text-muted-foreground">{t('dashboard.activeShortUrls')}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-4 pt-4 sm:px-6 sm:pt-6">
          <CardTitle className="text-sm font-medium">{t('dashboard.totalClicks')}</CardTitle>
          <MousePointerClick className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="text-2xl font-bold">{totalClicks}</div>
          <p className="text-xs text-muted-foreground">{t('dashboard.allTimeVisits')}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2 px-4 pt-4 sm:px-6 sm:pt-6">
          <CardTitle className="text-sm font-medium">{t('dashboard.last7Days')}</CardTitle>
          <TrendingUp className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent className="px-4 pb-4 sm:px-6 sm:pb-6">
          <div className="text-2xl font-bold">{recentClicks}</div>
          <p className="text-xs text-muted-foreground">
            {t('dashboard.avgClicksPerLink').replace('{avgClicks}', String(avgClicksPerLink))}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
