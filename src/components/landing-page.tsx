"use client";

import Link from "next/link";
import { useTranslations } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, Zap, Shield, BarChart3, QrCode, Star } from "lucide-react";
import { LanguageSwitcher } from "./language-switcher";

export default function LandingPage() {
  const t = useTranslations();

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b sticky top-0 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 z-50">
        <Link className="flex items-center justify-center" href="#">
          <Zap className="h-6 w-6 me-2" />
          <span className="font-bold text-xl">{t("common.appName")}</span>
        </Link>
        <nav className="ms-auto hidden md:flex gap-4 sm:gap-6 items-center">
          <LanguageSwitcher />
          <Link
            className="text-sm font-medium hover:underline underline-offset-4"
            href="#features"
          >
            {t("nav.features")}
          </Link>
          <Link
            className="text-sm font-medium hover:underline underline-offset-4"
            href="#pricing"
          >
            {t("nav.pricing")}
          </Link>
          <Link
            className="text-sm font-medium hover:underline underline-offset-4"
            href="/login"
          >
            {t("nav.login")}
          </Link>
          <Link href="/signup">
            <Button size="sm">{t("nav.getStarted")}</Button>
          </Link>
        </nav>
        <div className="ms-auto flex md:hidden gap-2 items-center">
          <LanguageSwitcher />
          <Link href="/login">
            <Button variant="ghost" size="sm">
              {t("nav.login")}
            </Button>
          </Link>
          <Link href="/signup">
            <Button size="sm">{t("nav.signup")}</Button>
          </Link>
        </div>
      </header>

      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-gradient-to-b from-black to-gray-900 text-white hero">
          <div className="w-full h-full absolute bg-holder"></div>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-2 max-w-3xl">
                <h1 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl/none animate-in fade-in slide-in-from-bottom-4 duration-1000 animate-wiggle">
                  {t("landing.hero.title")}
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r animate-pulse from-gray-300 via-gray-100 to-white">
                    {t("landing.hero.subtitle")}
                  </span>
                </h1>
                <p className="mx-auto max-w-[700px] text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
                  {t("landing.hero.description")}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300 w-full sm:w-auto px-4 sm:px-0">
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    className="bg-white text-black hover:bg-gray-200 w-full sm:w-auto"
                  >
                    {t("landing.hero.cta")}
                  </Button>
                </Link>
                <Link href="#features" className="w-full sm:w-auto">
                  <Button
                    size="lg"
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black w-full sm:w-auto bg-transparent"
                  >
                    {t("landing.hero.learnMore")}
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section
          id="features"
          className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900"
        >
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
              {t("landing.features.title")}
            </h2>
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              <Card>
                <CardHeader>
                  <BarChart3 className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>{t("landing.features.analytics.title")}</CardTitle>
                  <CardDescription>
                    {t("landing.features.analytics.description")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <QrCode className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>{t("landing.features.qrCode.title")}</CardTitle>
                  <CardDescription>
                    {t("landing.features.qrCode.description")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <Shield className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>{t("landing.features.password.title")}</CardTitle>
                  <CardDescription>
                    {t("landing.features.password.description")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <Zap className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>{t("landing.features.bulk.title")}</CardTitle>
                  <CardDescription>
                    {t("landing.features.bulk.description")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <BarChart3 className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>{t("landing.features.limits.title")}</CardTitle>
                  <CardDescription>
                    {t("landing.features.limits.description")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <Shield className="h-10 w-10 mb-2 text-primary" />
                  <CardTitle>{t("landing.features.slugs.title")}</CardTitle>
                  <CardDescription>
                    {t("landing.features.slugs.description")}
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
              {t("pricing.title")}
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
              <Card className="border-primary shadow-lg sm:scale-105">
                <CardHeader>
                  <CardTitle>{t("pricing.free.title")}</CardTitle>
                  <CardDescription>
                    {t("pricing.free.description")}
                  </CardDescription>
                  <div className="inline-block px-3 py-1 text-xs font-semibold text-primary-foreground bg-primary rounded-full mb-2">
                    {t("pricing.pro.badge")}
                  </div>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">
                      ${t("pricing.free.price")}
                    </span>
                    <span className="text-muted-foreground">
                      {t("pricing.perMonth")}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.free.features.0")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.free.features.1")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.free.features.2")}
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Link href="/signup" className="w-full">
                    <Button className="w-full" variant="outline">
                      {t("pricing.free.cta")}
                    </Button>
                  </Link>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>{t("pricing.pro.title")}</CardTitle>
                  <CardDescription>
                    {t("pricing.pro.description")}
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">
                      ${t("pricing.pro.price")}
                    </span>
                    <span className="text-muted-foreground">
                      {t("pricing.perMonth")}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.pro.features.0")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.pro.features.1")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.pro.features.2")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.pro.features.3")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.pro.features.4")}
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full disabled">
                    {t("pricing.pro.cta")}
                  </Button>
                </CardFooter>
              </Card>

              <Card className="sm:col-span-2 lg:col-span-1">
                <CardHeader>
                  <CardTitle>{t("pricing.enterprise.title")}</CardTitle>
                  <CardDescription>
                    {t("pricing.enterprise.description")}
                  </CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">
                      ${t("pricing.enterprise.price")}
                    </span>
                    <span className="text-muted-foreground">
                      {t("pricing.perMonth")}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.enterprise.features.0")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.enterprise.features.1")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.enterprise.features.2")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.enterprise.features.3")}
                    </li>
                    <li className="flex items-center">
                      <Check className="h-4 w-4 me-2 text-primary flex-shrink-0" />
                      {t("pricing.enterprise.features.4")}
                    </li>
                  </ul>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" variant="outline">
                    {t("pricing.enterprise.cta")}
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-gray-50 dark:bg-gray-900">
          <div className="container px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-12">
              {t("testimonials.title")}
            </h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <CardDescription>
                    {t("testimonials.items.0.quote")}
                  </CardDescription>
                  <div className="mt-4">
                    <p className="font-semibold">
                      {t("testimonials.items.0.author")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("testimonials.items.0.role")}
                    </p>
                  </div>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <CardDescription>
                    {t("testimonials.items.1.quote")}
                  </CardDescription>
                  <div className="mt-4">
                    <p className="font-semibold">
                      {t("testimonials.items.1.author")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("testimonials.items.1.role")}
                    </p>
                  </div>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <div className="flex mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <CardDescription>
                    {t("testimonials.items.2.quote")}
                  </CardDescription>
                  <div className="mt-4">
                    <p className="font-semibold">
                      {t("testimonials.items.2.author")}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {t("testimonials.items.2.role")}
                    </p>
                  </div>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32">
          <div className="container px-4 md:px-6">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter md:text-4xl lg:text-5xl text-center mb-8 md:mb-12">
              {t("landing.faq.title")}
            </h2>
            <div className="grid gap-4 sm:gap-6 md:grid-cols-2 max-w-4xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("landing.faq.items.0.question")}
                  </CardTitle>
                  <CardDescription>
                    {t("landing.faq.items.0.answer")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("landing.faq.items.1.question")}
                  </CardTitle>
                  <CardDescription>
                    {t("landing.faq.items.1.answer")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("landing.faq.items.2.question")}
                  </CardTitle>
                  <CardDescription>
                    {t("landing.faq.items.2.answer")}
                  </CardDescription>
                </CardHeader>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">
                    {t("landing.faq.items.3.question")}
                  </CardTitle>
                  <CardDescription>
                    {t("landing.faq.items.3.answer")}
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        <section className="w-full py-12 md:py-24 lg:py-32 bg-black text-white hero">
          <div className="w-full h-full absolute bg-holder"></div>
          <div className="container px-4 md:px-6">
            <div className="flex flex-col items-center space-y-4 text-center">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tighter md:text-4xl lg:text-5xl">
                {t("landing.cta.title")}
              </h2>
              <p className="max-w-[600px] text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 px-4">
                {t("landing.cta.description")}
              </p>
              <Link href="/signup" className="w-full sm:w-auto px-4 sm:px-0">
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-gray-200 w-full sm:w-auto"
                >
                  {t("landing.cta.button")}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 sm:flex-row py-6 w-full shrink-0 items-center px-4 md:px-6 border-t">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {t("landing.footer.copyright")}
        </p>
        <nav className="sm:ms-auto flex gap-4 sm:gap-6">
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            {t("landing.footer.terms")}
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            {t("landing.footer.privacy")}
          </Link>
          <Link className="text-xs hover:underline underline-offset-4" href="#">
            {t("landing.footer.contact")}
          </Link>
        </nav>
      </footer>
    </div>
  );
}
