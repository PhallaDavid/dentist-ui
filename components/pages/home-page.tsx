"use client"

import { LoginForm } from "@/components/login-form"
import { LanguageSwitch } from "@/components/language-switch"
import { useI18n } from "@/components/i18n-provider"

export function HomePage() {
  const { t } = useI18n()

  return (
    <div className="w-full lg:grid lg:min-h-svh lg:grid-cols-2">
      <div className="hidden bg-muted lg:block">
        <div className="flex h-full flex-col justify-between p-10">
          <div className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-2 text-lg font-semibold">
              <span className="rounded-md bg-foreground px-2 py-1 text-background">
                D
              </span>
              {t("common.brand")}
            </a>
            <LanguageSwitch />
          </div>
          <div className="space-y-3 text-foreground">
            <h2 className="text-3xl font-semibold leading-tight">
              {t("home.heroTitle")}
            </h2>
            <p className="text-sm text-muted-foreground">{t("home.heroBody")}</p>
            <blockquote className="border-l-2 border-foreground/20 pl-4 text-sm text-muted-foreground">
              “{t("home.heroQuote")}”
            </blockquote>
          </div>
        </div>
      </div>
      <div className="flex min-h-svh items-center justify-center bg-background px-6 py-12 lg:px-8">
        <div className="w-full max-w-sm">
          <LoginForm />
        </div>
      </div>
    </div>
  )
}
