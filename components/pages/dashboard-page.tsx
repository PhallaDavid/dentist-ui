"use client"

import {
  CalendarCheck2Icon,
  MessageCircleIcon,
  StethoscopeIcon,
} from "lucide-react"

import { AppShell } from "@/components/layouts/app-shell"
import { useI18n } from "@/components/i18n-provider"

export function DashboardPageContent() {
  const { t } = useI18n()

  return (
    <AppShell sectionLabel={t("common.dashboard")} title={t("common.welcomeBack")}>
      <div className="mx-auto w-full max-w-7xl px-6 py-6 transition-[max-width,padding,margin] duration-200 md:peer-data-[state=collapsed]:max-w-full md:peer-data-[state=collapsed]:mx-0 md:peer-data-[state=collapsed]:px-10">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {t("dashboard.todaysPatients")}
                </p>
                <p className="mt-2 text-3xl font-semibold">18</p>
              </div>
              <span className="rounded-xl bg-primary/10 p-3 text-primary">
                <StethoscopeIcon className="size-5" />
              </span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              +12% from last week
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {t("dashboard.openTreatments")}
                </p>
                <p className="mt-2 text-3xl font-semibold">7</p>
              </div>
              <span className="rounded-xl bg-primary/10 p-3 text-primary">
                <CalendarCheck2Icon className="size-5" />
              </span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              3 pending approvals
            </p>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground">
                  {t("dashboard.messages")}
                </p>
                <p className="mt-2 text-3xl font-semibold">5</p>
              </div>
              <span className="rounded-xl bg-primary/10 p-3 text-primary">
                <MessageCircleIcon className="size-5" />
              </span>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              2 new since yesterday
            </p>
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">
                {t("dashboard.upcoming")}
              </h2>
              <span className="text-xs text-muted-foreground">Today</span>
            </div>
            <div className="mt-4 grid gap-3">
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background px-4 py-3">
                <div>
                  <p className="font-medium">Mina Chen</p>
                  <p className="text-sm text-muted-foreground">
                    {t("appointments.crown")}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">09:30 AM</p>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background px-4 py-3">
                <div>
                  <p className="font-medium">Luis Ortega</p>
                  <p className="text-sm text-muted-foreground">
                    {t("appointments.cleaning")}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">11:00 AM</p>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-border/70 bg-background px-4 py-3">
                <div>
                  <p className="font-medium">Ava Singh</p>
                  <p className="text-sm text-muted-foreground">
                    {t("appointments.consultation")}
                  </p>
                </div>
                <p className="text-sm text-muted-foreground">02:15 PM</p>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-border bg-card p-6">
            <h2 className="text-lg font-semibold">
              {t("dashboard.patientMix")}
            </h2>
            <div className="mt-6 flex items-center gap-6">
              <div className="relative size-32">
                <svg viewBox="0 0 120 120" className="size-full">
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="var(--chart-5)"
                    strokeWidth="16"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="var(--chart-1)"
                    strokeWidth="16"
                    strokeDasharray="150.8 150.8"
                    strokeDashoffset="0"
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="var(--chart-2)"
                    strokeWidth="16"
                    strokeDasharray="68.5 150.8"
                    strokeDashoffset="-150.8"
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="48"
                    fill="none"
                    stroke="var(--chart-3)"
                    strokeWidth="16"
                    strokeDasharray="52.8 150.8"
                    strokeDashoffset="-219.3"
                    strokeLinecap="round"
                    transform="rotate(-90 60 60)"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-2xl font-semibold">58%</span>
                  <span className="text-xs text-muted-foreground">
                    {t("dashboard.newPatients")}
                  </span>
                </div>
              </div>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between gap-6">
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-flex size-2.5 rounded-full"
                      style={{ backgroundColor: "var(--chart-1)" }}
                    />
                    {t("dashboard.newPatients")}
                  </span>
                  <span className="font-medium">58%</span>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-flex size-2.5 rounded-full"
                      style={{ backgroundColor: "var(--chart-2)" }}
                    />
                    {t("dashboard.returningPatients")}
                  </span>
                  <span className="font-medium">26%</span>
                </div>
                <div className="flex items-center justify-between gap-6">
                  <span className="flex items-center gap-2">
                    <span
                      className="inline-flex size-2.5 rounded-full"
                      style={{ backgroundColor: "var(--chart-3)" }}
                    />
                    {t("dashboard.emergencyPatients")}
                  </span>
                  <span className="font-medium">16%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
