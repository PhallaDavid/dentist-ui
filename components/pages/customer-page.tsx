"use client"

import * as React from "react"
import { SearchIcon } from "lucide-react"

import { AppShell } from "@/components/layouts/app-shell"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useI18n } from "@/components/i18n-provider"

type Customer = {
  id: number
  name: string
  phone: string
  email: string
  lastVisit: string
  status: "Active" | "Inactive"
}

const CUSTOMER_DATA: Customer[] = [
  {
    id: 1,
    name: "Mina Chen",
    phone: "012 345 678",
    email: "mina.chen@example.com",
    lastVisit: "Mar 4, 2026",
    status: "Active",
  },
  {
    id: 2,
    name: "Luis Ortega",
    phone: "010 663 214",
    email: "luis.ortega@example.com",
    lastVisit: "Mar 1, 2026",
    status: "Active",
  },
  {
    id: 3,
    name: "Ava Singh",
    phone: "098 771 209",
    email: "ava.singh@example.com",
    lastVisit: "Feb 27, 2026",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Sophea Lim",
    phone: "092 550 889",
    email: "sophea.lim@example.com",
    lastVisit: "Feb 20, 2026",
    status: "Active",
  },
  {
    id: 5,
    name: "Jonas Kim",
    phone: "017 843 550",
    email: "jonas.kim@example.com",
    lastVisit: "Feb 10, 2026",
    status: "Inactive",
  },
]

export function CustomerPageContent() {
  const { t } = useI18n()
  const [query, setQuery] = React.useState("")

  const filtered = React.useMemo(() => {
    const value = query.trim().toLowerCase()

    return CUSTOMER_DATA.filter((customer) => {
      const matchesName =
        !value || customer.name.toLowerCase().includes(value)
      const matchesPhone =
        !value || customer.phone.toLowerCase().includes(value)
      return matchesName || matchesPhone
    })
  }, [query])

  return (
    <AppShell
      sectionLabel={t("common.customer")}
      title={t("customer.title")}
    >
      <div className="mx-auto w-full max-w-full px-6 py-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full md:max-w-sm">
            <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder={t("customer.searchName")}
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="pl-9"
            />
          </div>
          <Dialog>
            <DialogTrigger asChild>
              <Button>{t("customer.addNew")}</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>{t("customer.addTitle")}</DialogTitle>
                <DialogDescription>
                  {t("customer.addDescription")}
                </DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="customer-name">
                    {t("customer.formName")}
                  </Label>
                  <Input id="customer-name" placeholder="Mina Chen" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="customer-phone">
                    {t("customer.formPhone")}
                  </Label>
                  <Input id="customer-phone" placeholder="012 345 678" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="customer-email">
                    {t("customer.formEmail")}
                  </Label>
                  <Input
                    id="customer-email"
                    type="email"
                    placeholder="name@example.com"
                  />
                </div>
                <div className="grid gap-2">
                  <Label>{t("customer.formStatus")}</Label>
                  <Select defaultValue="active">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="active">Active</SelectItem>
                      <SelectItem value="inactive">Inactive</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter className="gap-2 sm:gap-0">
                <DialogClose asChild>
                  <Button variant="outline">{t("customer.formCancel")}</Button>
                </DialogClose>
                <DialogClose asChild>
                  <Button>{t("customer.formSave")}</Button>
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        <div className="mt-6 overflow-hidden rounded-2xl border border-border bg-card">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-muted/50 text-xs uppercase text-muted-foreground">
                <tr>
                  <th className="px-4 py-3">{t("customer.tableName")}</th>
                  <th className="px-4 py-3">{t("customer.tablePhone")}</th>
                  <th className="px-4 py-3">{t("customer.tableEmail")}</th>
                  <th className="px-4 py-3">{t("customer.tableLastVisit")}</th>
                  <th className="px-4 py-3">{t("customer.tableStatus")}</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-4 py-10 text-center text-sm text-muted-foreground"
                    >
                      {t("customer.empty")}
                    </td>
                  </tr>
                ) : (
                  filtered.map((customer) => (
                    <tr
                      key={customer.id}
                      className="border-t border-border/60"
                    >
                      <td className="px-4 py-3 font-medium">
                        {customer.name}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {customer.phone}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {customer.email}
                      </td>
                      <td className="px-4 py-3 text-muted-foreground">
                        {customer.lastVisit}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                            customer.status === "Active"
                              ? "bg-primary/10 text-primary"
                              : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {customer.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  )
}
