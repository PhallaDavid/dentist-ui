"use client"

import { useI18n } from "@/components/i18n-provider"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const LANG_OPTIONS = [
  { value: "en", label: "English", flag: "🇬🇧" },
  { value: "km", label: "Khmer", flag: "🇰🇭" },
]

export function LanguageSwitch() {
  const { locale, setLocale } = useI18n()

  const selected = LANG_OPTIONS.find((option) => option.value === locale)

  return (
    <Select
      value={locale}
      onValueChange={(value) => setLocale(value as "en" | "km")}
    >
      <SelectTrigger className="h-8 w-[140px] justify-between">
        <SelectValue placeholder="Language">
          {selected ? (
            <span className="flex items-center gap-2">
              <span className="text-base leading-none">{selected.flag}</span>
              <span className="text-sm">{selected.label}</span>
            </span>
          ) : null}
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        {LANG_OPTIONS.map((option) => (
          <SelectItem key={option.value} value={option.value}>
            <span className="flex items-center gap-2">
              <span className="text-base leading-none">{option.flag}</span>
              <span>{option.label}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
