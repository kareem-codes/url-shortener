"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ExternalLink,
  BarChart2,
  Trash2,
  QrCode,
  Copy,
  Edit,
  Search,
  Lock,
  ChevronLeft,
  ChevronRight,
  Link2,
} from "lucide-react";
import Link from "next/link";
import { QRCodeSVG } from "qrcode.react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { EditLinkDialog } from "@/components/edit-link-dialog";
import { useTranslations } from "@/lib/i18n";

function PasswordProtectionForm({ link }: { link: LinkItem }) {
  const router = useRouter();
  const t = useTranslations();
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`/api/link/${link.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          title: link.title,
          targetUrl: link.targetUrl, 
          slug: link.slug,
          password: password || null 
        }),
      });

      if (res.ok) {
        toast.success(password ? t('password.protectionAdded') : t('password.protectionRemoved'));
        router.refresh();
      } else {
        const data = await res.json();
        toast.error(data.message || t('link.linkUpdateFailed'));
      }
    } catch (error) {
      toast.error(t('errors.generic'));
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/link/${link.id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ 
          title: link.title,
          targetUrl: link.targetUrl, 
          slug: link.slug,
          password: null 
        }),
      });

      if (res.ok) {
        toast.success(t('password.protectionRemoved'));
        router.refresh();
      } else {
        const data = await res.json();
        toast.error(data.message || t('password.removeFailed'));
      }
    } catch (error) {
      toast.error(t('errors.generic'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {link.password && (
        <div className="bg-muted p-3 rounded-md">
          <p className="text-sm text-muted-foreground">
            {t('password.currentlyProtected')}
          </p>
        </div>
      )}
      <div className="space-y-2">
        <label htmlFor="password" className="text-sm font-medium">
          {link.password ? t('password.newPassword') : t('auth.password')}
        </label>
        <Input
          id="password"
          type="text"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={link.password ? t('password.enterNewPassword') : t('password.enterPassword')}
          className="w-full"
        />
        <p className="text-xs text-muted-foreground">
          {link.password 
            ? t('password.updatePasswordHelp') 
            : t('password.addPasswordHelp')}
        </p>
      </div>
      <div className="flex gap-2">
        {link.password && (
          <Button
            type="button"
            variant="outline"
            onClick={handleRemove}
            disabled={loading}
            className="flex-1"
          >
            {t('password.removePassword')}
          </Button>
        )}
        <Button type="submit" disabled={loading || !password} className="flex-1">
          {loading ? t('password.saving') : (link.password ? t('password.updatePassword') : t('password.addPassword'))}
        </Button>
      </div>
    </form>
  );
}

interface LinkItem {
  id: string;
  title: string;
  targetUrl: string;
  slug: string;
  createdAt: Date;
  currentClicks: number;
  expiresAt: Date | null;
  password: string | null;
  maxClicks: number | null;
  _count: {
    visits: number;
  };
}

export function DashboardLinks({
  links,
  currentPage,
  totalPages,
  searchParams,
}: {
  links: LinkItem[];
  currentPage: number;
  totalPages: number;
  searchParams: { search?: string; sort?: string };
}) {
  const router = useRouter();
  const t = useTranslations();
  const [deleting, setDeleting] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState(searchParams.search || "");
  const [selectedLinks, setSelectedLinks] = useState<Set<string>>(new Set());

  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams();
      if (searchTerm) params.set("search", searchTerm);
      if (searchParams.sort) params.set("sort", searchParams.sort);
      router.push(`/dashboard?${params.toString()}`);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  const handleDelete = async (id: string) => {
    if (!confirm(t('link.deleteConfirm'))) return;

    setDeleting(id);
    try {
      const res = await fetch(`/api/link/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        toast.success(t('link.linkDeleted'));
        router.refresh();
      } else {
        toast.error(t('link.linkDeleteFailed'));
      }
    } catch (error) {
      toast.error(t('errors.generic'));
    } finally {
      setDeleting(null);
    }
  };

  const handleBulkDelete = async () => {
    if (selectedLinks.size === 0) return;
    if (!confirm(t('link.deleteBulkConfirm').replace('{count}', String(selectedLinks.size)))) return;

    try {
      await Promise.all(
        Array.from(selectedLinks).map((id) =>
          fetch(`/api/link/${id}`, { method: "DELETE" })
        )
      );
      toast.success(t('link.linksDeleted').replace('{count}', String(selectedLinks.size)));
      setSelectedLinks(new Set());
      router.refresh();
    } catch (error) {
      toast.error(t('link.linkDeleteFailed'));
    }
  };

  const handleCopy = (slug: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard.writeText(url);
    toast.success(t('link.linksCopied'));
  };

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    if (searchParams.sort) params.set("sort", searchParams.sort);
    router.push(`/dashboard?${params.toString()}`);
  };

  const handleSort = (sort: string) => {
    const params = new URLSearchParams();
    if (searchTerm) params.set("search", searchTerm);
    params.set("sort", sort);
    router.push(`/dashboard?${params.toString()}`);
  };

  const toggleSelect = (id: string) => {
    const newSelected = new Set(selectedLinks);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedLinks(newSelected);
  };

  const toggleSelectAll = () => {
    if (selectedLinks.size === links.length) {
      setSelectedLinks(new Set());
    } else {
      setSelectedLinks(new Set(links.map((l) => l.id)));
    }
  };

  if (links.length === 0 && !searchParams.search) {
    return (
      <Card className="border-dashed">
        <CardHeader className="text-center py-12">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <Link2 className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="text-xl">{t('dashboard.noLinksYet')}</CardTitle>
          <CardDescription className="text-base mt-2">
            {t('dashboard.noLinksDescription')}
          </CardDescription>
        </CardHeader>
      </Card>
    );
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
        <div className="flex-1">
          <Input
            placeholder={t("dashboard.searchLinks")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full sm:max-w-sm"
          />
        </div>
        <Select
          value={searchParams.sort || "newest"}
          onValueChange={handleSort}
        >
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder={t("dashboard.sortBy")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="newest">{t("dashboard.newestFirst")}</SelectItem>
            <SelectItem value="oldest">{t("dashboard.oldestFirst")}</SelectItem>
            <SelectItem value="clicks">{t("dashboard.mostClicks")}</SelectItem>
          </SelectContent>
        </Select>
        {selectedLinks.size > 0 && (
          <Button onClick={handleBulkDelete} variant="destructive" size="sm">
            {t("dashboard.deleteSelected").replace(
              "{count}",
              String(selectedLinks.size)
            )}
          </Button>
        )}
      </div>

      {links.length === 0 ? (
        <Card className="border-dashed">
          <CardHeader className="text-center py-12">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <CardTitle className="text-xl">
              {t("dashboard.noLinksFound")}
            </CardTitle>
            <CardDescription className="text-base mt-2">
              {t("dashboard.noLinksFoundDescription")}
            </CardDescription>
            <div className="mt-4">
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  router.push("/dashboard");
                }}
              >
                {t("dashboard.clearFilters")}
              </Button>
            </div>
          </CardHeader>
        </Card>
      ) : (
        <>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={selectedLinks.size === links.length && links.length > 0}
              onChange={toggleSelectAll}
              className="rounded"
            />
            <span>{t("common.selectAll")}</span>
          </div>
          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {links.map((link) => (
              <Card
                key={link.id}
                className={`overflow-hidden ${
                  selectedLinks.has(link.id) ? "ring-2 ring-primary" : ""
                }`}
              >
                <CardHeader className="pb-3 px-3 pt-3 sm:px-4 sm:pt-4">
                  <div className="flex items-start gap-1.5 overflow-hidden">
                    <input
                      type="checkbox"
                      checked={selectedLinks.has(link.id)}
                      onChange={() => toggleSelect(link.id)}
                      className="rounded mt-1 flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0 overflow-hidden">
                      <div className="flex items-start justify-between gap-1 mb-1">
                        <div className="flex-1 min-w-0">
                          <CardTitle
                            className="text-xs sm:text-sm font-semibold truncate flex items-center"
                            title={link.title}
                          >
                            {link.title || link.slug}
                          </CardTitle>
                          <p
                            className="text-[9px] sm:text-[10px] text-muted-foreground font-mono truncate"
                            dir="ltr"
                            title={`/${link.slug}`}
                          >
                            /{link.slug}
                          </p>
                        </div>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`h-6 w-6 flex-shrink-0 -mt-1 ${
                                link.password
                                  ? "text-green-600 hover:text-green-700"
                                  : ""
                              }`}
                              title={
                                link.password
                                  ? t("password.protected")
                                  : t("password.addProtection")
                              }
                            >
                              <Lock className="h-3 w-3" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle>
                                {link.password
                                  ? t("password.removeProtection")
                                  : t("password.addProtection")}
                              </DialogTitle>
                            </DialogHeader>
                            <PasswordProtectionForm link={link} />
                          </DialogContent>
                        </Dialog>

                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => handleCopy(link.slug)}
                          className="h-6 w-6 flex-shrink-0 -mt-1"
                          title={t("link.copyToClipboard")}
                        >
                          <Copy className="h-3 w-3" />
                        </Button>
                      </div>
                      <div className="min-w-0 overflow-hidden">
                        <CardDescription
                          className="truncate text-[9px] sm:text-[10px]"
                          title={link.targetUrl}
                          style={{ wordBreak: "break-all" }}
                          dir="ltr"
                        >
                          {link.targetUrl}
                        </CardDescription>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {link.expiresAt && (
                          <span className="inline-flex items-center px-1 py-0.5 rounded text-[9px] font-medium bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                            {t("link.exp").replace(
                              "{date}",
                              new Date(link.expiresAt).toLocaleDateString(
                                "en-US",
                                { month: "short", day: "numeric" }
                              )
                            )}
                          </span>
                        )}

                        {link.maxClicks && (
                          <span className="inline-flex items-center px-1 py-0.5 rounded text-[9px] font-medium bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200">
                            {t("link.clicksLimit")
                              .replace("{current}", String(link.currentClicks))
                              .replace("{max}", String(link.maxClicks))}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pt-0 pe-3 pb-3 sm:pe-4 sm:pb-4 ps-6">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex flex-col">
                      <div className="text-base sm:text-lg font-bold">
                        {link._count.visits}
                        <span className="text-[9px] text-muted-foreground ms-1 font-normal">
                          {t("common.clicks")}
                        </span>
                      </div>
                    </div>
                    <div className="flex gap-0 flex-shrink-0 flex-wrap justify-end">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        asChild
                        title={t("link.visitLink")}
                      >
                        <Link href={`/${link.slug}`} target="_blank">
                          <ExternalLink className="h-3 w-3" />
                        </Link>
                      </Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7"
                            title={t("link.qrCode")}
                          >
                            <QrCode className="h-3 w-3" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-md flex flex-col items-center">
                          <DialogHeader>
                            <DialogTitle>
                              {t("link.qrCodeTitle").replace(
                                "{slug}",
                                link.slug
                              )}
                            </DialogTitle>
                          </DialogHeader>
                          <div className="p-4 bg-white rounded-lg">
                            <QRCodeSVG
                              value={`${window.location.origin}/${link.slug}`}
                              size={200}
                            />
                          </div>
                          <p className="text-sm text-muted-foreground text-center">
                            {t("link.qrCodeDescription").replace(
                              "{url}",
                              `${window.location.origin}/${link.slug}`
                            )}
                          </p>
                        </DialogContent>
                      </Dialog>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        asChild
                        title={t("link.viewAnalytics")}
                      >
                        <Link href={`/dashboard/analytics/${link.id}`}>
                          <BarChart2 className="h-3 w-3" />
                        </Link>
                      </Button>
                      <EditLinkDialog link={link} />
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7"
                        onClick={() => handleDelete(link.id)}
                        disabled={deleting === link.id}
                        title={t("link.deleteLink")}
                      >
                        <Trash2 className="h-3 w-3 text-destructive" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-6">
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === 1}
                onClick={() => {
                  const params = new URLSearchParams();
                  if (searchTerm) params.set("search", searchTerm);
                  if (searchParams.sort) params.set("sort", searchParams.sort);
                  params.set("page", String(currentPage - 1));
                  router.push(`/dashboard?${params.toString()}`);
                }}
              >
                <ChevronLeft className="h-4 w-4" />
                {t("common.previous")}
              </Button>
              <span className="text-sm text-muted-foreground">
                {t("dashboard.page")
                  .replace("{current}", String(currentPage))
                  .replace("{total}", String(totalPages))}
              </span>
              <Button
                variant="outline"
                size="sm"
                disabled={currentPage === totalPages}
                onClick={() => {
                  const params = new URLSearchParams();
                  if (searchTerm) params.set("search", searchTerm);
                  if (searchParams.sort) params.set("sort", searchParams.sort);
                  params.set("page", String(currentPage + 1));
                  router.push(`/dashboard?${params.toString()}`);
                }}
              >
                {t("common.next")}
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
