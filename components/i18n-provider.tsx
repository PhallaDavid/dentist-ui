"use client"

import * as React from "react"

import { defaultLocale, isLocale, type Locale, translate } from "@/lib/i18n"

type I18nContextValue = {
  locale: Locale
  setLocale: (locale: Locale) => void
  t: (key: string) => string
}

const I18nContext = React.createContext<I18nContextValue | null>(null)

const STORAGE_KEY = "app-locale"

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>(defaultLocale)

  React.useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored && isLocale(stored)) {
      setLocaleState(stored)
      document.documentElement.lang = stored
    }
  }, [])

  const setLocale = React.useCallback((value: Locale) => {
    setLocaleState(value)
    window.localStorage.setItem(STORAGE_KEY, value)
    document.documentElement.lang = value
  }, [])

  const t = React.useCallback((key: string) => translate(locale, key), [locale])

  const value = React.useMemo<I18nContextValue>(
    () => ({ locale, setLocale, t }),
    [locale, setLocale, t]
  )

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = React.useContext(I18nContext)
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider.")
  }
  return context
}
