"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Download,
  Calendar,
  Eye,
  Monitor,
  Globe,
  MousePointerClick,
} from "lucide-react";
import { exportToCSV } from "@/lib/analytics";
import { useTranslations } from "@/lib/i18n";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface Visit {
  id: string;
  timestamp: Date;
  device: string | null;
  browser: string | null;
  country: string | null;
  referrer: string | null;
}

export function AnalyticsCharts({
  visits: initialVisits,
}: {
  visits: Visit[];
}) {
  const t = useTranslations();
  const [timeRange, setTimeRange] = useState<"7d" | "30d" | "all">("7d");
  const [currentPage, setCurrentPage] = useState(1);
  const visitsPerPage = 10;

  const filterByTimeRange = (visits: Visit[]) => {
    if (timeRange === "all") return visits;

    const now = new Date();
    const daysAgo = timeRange === "7d" ? 7 : 30;
    const cutoffDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);

    return visits.filter((visit) => new Date(visit.timestamp) >= cutoffDate);
  };

  const visits = filterByTimeRange(initialVisits);

  const visitsByDate = visits.reduce((acc, visit) => {
    const date = new Date(visit.timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    acc[date] = (acc[date] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const dateData = Object.entries(visitsByDate)
    .map(([date, count]) => ({
      date,
      visits: count,
    }))
    .slice(-30);

  const deviceData = visits.reduce((acc, visit) => {
    let device = visit.device || "Unknown";
    // Normalize device data - if it doesn't contain '/', treat as old format
    if (!device.includes("/") && device !== "Unknown") {
      device = `${device}/Other`;
    }
    acc[device] = (acc[device] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const deviceChartData = Object.entries(deviceData)
    .map(([name, value]) => ({
      name,
      count: value,
    }))
    .sort((a, b) => b.count - a.count);

  const browserData = visits.reduce((acc, visit) => {
    const browser = visit.browser || "Unknown";
    acc[browser] = (acc[browser] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const browserChartData = Object.entries(browserData)
    .map(([name, value]) => ({ name, count: value }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const referrerData = visits.reduce((acc, visit) => {
    let referrer = "Direct";
    if (visit.referrer && visit.referrer !== "direct") {
      try {
        referrer = new URL(visit.referrer).hostname;
      } catch {
        referrer = visit.referrer;
      }
    }
    acc[referrer] = (acc[referrer] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const referrerChartData = Object.entries(referrerData)
    .map(([name, value]) => ({ name, count: value }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 5);

  const countryData = visits.reduce((acc, visit) => {
    const country = visit.country || "Unknown";
    acc[country] = (acc[country] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const countryChartData = Object.entries(countryData)
    .map(([name, value]) => ({ name, count: value }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 8);

  const handleExport = () => {
    const exportData = visits.map((visit) => ({
      timestamp: new Date(visit.timestamp).toISOString(),
      device: visit.device || "Unknown",
      browser: visit.browser || "Unknown",
      country: visit.country || "Unknown",
      referrer: visit.referrer || "Direct",
    }));

    exportToCSV(
      exportData,
      `analytics-${new Date().toISOString().split("T")[0]}.csv`
    );
  };

  const totalPages = Math.ceil(visits.length / visitsPerPage);
  const paginatedVisits = visits
    .sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
    .slice((currentPage - 1) * visitsPerPage, currentPage * visitsPerPage);

  const uniqueVisitors = new Set(visits.map((v) => `${v.device}-${v.browser}`))
    .size;
  const avgVisitsPerDay =
    visits.length > 0
      ? (visits.length / Math.max(1, dateData.length)).toFixed(1)
      : 0;

  return (
    <>
      <div className="col-span-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
        <div className="flex items-center gap-2 sm:gap-4">
          <Calendar className="h-5 w-5 text-muted-foreground flex-shrink-0" />
          <Select
            value={timeRange}
            onValueChange={(value: any) => setTimeRange(value)}
          >
            <SelectTrigger className="w-full sm:w-[180px]">
              <SelectValue placeholder={t("analytics.selectTimeRange")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">{t("analytics.last7Days")}</SelectItem>
              <SelectItem value="30d">{t("analytics.last30Days")}</SelectItem>
              <SelectItem value="all">{t("analytics.allTime")}</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button onClick={handleExport} variant="outline" size="sm">
          <Download className="h-4 w-4 me-2" />
          {t("analytics.exportCsv")}
        </Button>
      </div>

      <div className="col-span-7 grid gap-4 grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("analytics.totalVisits")}
            </CardTitle>
            <Eye className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{visits.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {timeRange === "7d"
                ? t("analytics.last7Days")
                : timeRange === "30d"
                ? t("analytics.last30Days")
                : t("analytics.allTime")}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("analytics.uniqueVisitors")}
            </CardTitle>
            <MousePointerClick className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{uniqueVisitors}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {t("analytics.estimatedUnique")}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("analytics.avgPerDay")}
            </CardTitle>
            <Monitor className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{avgVisitsPerDay}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {t("analytics.dailyAverage")}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {t("analytics.topCountry")}
            </CardTitle>
            <Globe className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold truncate">
              {countryChartData[0]?.name || t("analytics.naCountry")}
            </div>
            <p className="text-xs text-muted-foreground mt-1">
              {countryChartData[0]?.count || 0} {t("analytics.visits")}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="col-span-7 lg:col-span-4">
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">
            {t("analytics.devices")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {deviceChartData.length > 0 ? (
            <div className="space-y-3">
              {deviceChartData.map((item, index) => {
                const total = deviceChartData.reduce(
                  (sum, d) => sum + d.count,
                  0
                );
                const percentage = ((item.count / total) * 100).toFixed(1);
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className="font-medium truncate flex-1"
                        title={item.name}
                      >
                        {item.name}
                      </span>
                      <span className="text-muted-foreground ml-2">
                        {item.count} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-[200px] text-muted-foreground text-sm">
              {t("analytics.noVisitsYet")}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="col-span-7 lg:col-span-3">
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">
            {t("analytics.topBrowsers")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {browserChartData.length > 0 ? (
            <div className="space-y-3">
              {browserChartData.map((item, index) => {
                const total = browserChartData.reduce(
                  (sum, d) => sum + d.count,
                  0
                );
                const percentage = ((item.count / total) * 100).toFixed(1);
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className="font-medium truncate flex-1"
                        title={item.name}
                      >
                        {item.name}
                      </span>
                      <span className="text-muted-foreground ml-2">
                        {item.count} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-[200px] text-muted-foreground text-sm">
              {t("analytics.noVisitsYet")}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="col-span-7 lg:col-span-4">
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">
            {t("analytics.topReferrers")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {referrerChartData.length > 0 ? (
            <div className="space-y-3">
              {referrerChartData.map((item, index) => {
                const total = referrerChartData.reduce(
                  (sum, d) => sum + d.count,
                  0
                );
                const percentage = ((item.count / total) * 100).toFixed(1);
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className="font-medium truncate flex-1"
                        title={item.name}
                      >
                        {item.name}
                      </span>
                      <span className="text-muted-foreground ml-2">
                        {item.count} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-[200px] text-muted-foreground text-sm">
              {t("analytics.noVisitsYet")}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="col-span-7 lg:col-span-3">
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">
            {t("analytics.geoDistribution")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {countryChartData.length > 0 ? (
            <div className="space-y-3">
              {countryChartData.map((item, index) => {
                const total = countryChartData.reduce(
                  (sum, d) => sum + d.count,
                  0
                );
                const percentage = ((item.count / total) * 100).toFixed(1);
                return (
                  <div key={index} className="space-y-1">
                    <div className="flex items-center justify-between text-sm">
                      <span
                        className="font-medium truncate flex-1"
                        title={item.name}
                      >
                        {item.name}
                      </span>
                      <span className="text-muted-foreground ml-2">
                        {item.count} ({percentage}%)
                      </span>
                    </div>
                    <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-amber-500 rounded-full transition-all duration-500"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="flex items-center justify-center h-[200px] text-muted-foreground text-sm">
              {t("analytics.noVisitsYet")}
            </div>
          )}
        </CardContent>
      </Card>
      <Card className="col-span-7">
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">
            {t("analytics.recentVisits")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-4 sm:mx-0">
            <div className="min-w-[640px] px-4 sm:px-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>{t("analytics.timestamp")}</TableHead>
                    <TableHead>{t("analytics.device")}</TableHead>
                    <TableHead>{t("analytics.browser")}</TableHead>
                    <TableHead>{t("analytics.country")}</TableHead>
                    <TableHead>{t("analytics.referrer")}</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {paginatedVisits.length === 0 ? (
                    <TableRow>
                      <TableCell
                        colSpan={5}
                        className="text-center text-muted-foreground"
                      >
                        {t("analytics.noVisitsYet")}
                      </TableCell>
                    </TableRow>
                  ) : (
                    paginatedVisits.map((visit) => (
                      <TableRow key={visit.id}>
                        <TableCell className="font-mono text-xs">
                          {new Date(visit.timestamp).toLocaleString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                            {visit.device || t("analytics.unknown")}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                            {visit.browser || t("analytics.unknown")}
                          </span>
                        </TableCell>
                        <TableCell>
                          <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                            {visit.country || t("analytics.unknown")}
                          </span>
                        </TableCell>
                        <TableCell className="max-w-xs truncate text-xs">
                          {visit.referrer && visit.referrer !== "direct" ? (
                            (() => {
                              try {
                                const url = new URL(visit.referrer);
                                return (
                                  <a
                                    href={visit.referrer}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-primary hover:underline"
                                    title={visit.referrer}
                                  >
                                    {url.hostname}
                                  </a>
                                );
                              } catch {
                                return (
                                  <span className="text-muted-foreground">
                                    {visit.referrer}
                                  </span>
                                );
                              }
                            })()
                          ) : (
                            <span className="text-muted-foreground">
                              {t("analytics.direct")}
                            </span>
                          )}
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </div>
          {totalPages > 1 && (
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4">
              <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
                {t("analytics.showing")
                  .replace(
                    "{from}",
                    String((currentPage - 1) * visitsPerPage + 1)
                  )
                  .replace(
                    "{to}",
                    String(Math.min(currentPage * visitsPerPage, visits.length))
                  )
                  .replace("{total}", String(visits.length))}
              </p>
              <div className="flex gap-2 justify-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                >
                  {t("common.previous")}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  {t("common.next")}
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="col-span-7">
        <CardHeader>
          <CardTitle className="text-base sm:text-lg">
            {t("analytics.visitsOverTime")}
          </CardTitle>
        </CardHeader>
        <CardContent className="pl-0 sm:pl-2">
          <ResponsiveContainer width="100%" height={350}>
            <LineChart data={dateData}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="date"
                stroke="#888888"
                fontSize={12}
                tickLine={false}
              />
              <YAxis
                stroke="#888888"
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--background))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                  padding: "8px 12px",
                }}
                cursor={{ stroke: "hsl(var(--muted))", strokeWidth: 1 }}
              />
              <Line
                type="monotone"
                dataKey="visits"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </>
  );
}
