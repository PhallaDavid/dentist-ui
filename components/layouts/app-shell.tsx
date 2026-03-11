"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  ChevronDownIcon,
  ChevronRightIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  SettingsIcon,
  UsersIcon,
} from "lucide-react"
import * as React from "react"

import { LanguageSwitch } from "@/components/language-switch"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { useI18n } from "@/components/i18n-provider"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

type NavItem = {
  href: string
  labelKey: string
  icon: React.ReactNode
}

const NAV_ITEMS: NavItem[] = [
  {
    href: "/dashboard",
    labelKey: "common.dashboard",
    icon: <LayoutDashboardIcon />,
  },
  {
    href: "/customer",
    labelKey: "common.customer",
    icon: <UsersIcon />,
  },
  {
    href: "/report",
    labelKey: "common.report",
    icon: <FileTextIcon />,
  },
  {
    href: "/setting",
    labelKey: "common.setting",
    icon: <SettingsIcon />,
  },
]

const SETTINGS_CHILDREN: NavItem[] = [
  { href: "/store", labelKey: "nav.store", icon: <div className="size-2" /> },
  { href: "/user", labelKey: "nav.user", icon: <div className="size-2" /> },
  { href: "/role", labelKey: "nav.role", icon: <div className="size-2" /> },
  {
    href: "/profile",
    labelKey: "nav.profile",
    icon: <div className="size-2" />,
  },
]

type AppShellProps = {
  sectionLabel?: string
  title: string
  subtitle?: string
  children: React.ReactNode
}

export function AppShell({
  sectionLabel,
  title,
  subtitle,
  children,
}: AppShellProps) {
  const { t } = useI18n()
  const pathname = usePathname()
  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const [menuOpen, setMenuOpen] = React.useState(false)
  const [logoutOpen, setLogoutOpen] = React.useState(false)
  const menuRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    if (!menuOpen) return
    const handleClick = (event: MouseEvent) => {
      if (!menuRef.current) return
      if (!menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener("mousedown", handleClick)
    return () => document.removeEventListener("mousedown", handleClick)
  }, [menuOpen])

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="gap-3 px-3 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="rounded-md bg-sidebar-foreground px-2 py-1 text-xs font-semibold text-sidebar">
                D
              </span>
              <div>
                <p className="text-sm font-semibold">{t("common.brand")}</p>
                <p className="text-xs text-sidebar-foreground/70">
                  {t("common.clinicPortal")}
                </p>
              </div>
            </div>
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu className="gap-1 px-2">
            {NAV_ITEMS.map((item) => (
              <SidebarMenuItem key={item.href}>
                {item.href === "/setting" ? (
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    className="data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:hover:bg-primary/90"
                    onClick={() => setSettingsOpen((open) => !open)}
                  >
                    {item.icon}
                    <span className="flex-1">{t(item.labelKey)}</span>
                    {settingsOpen ? (
                      <ChevronDownIcon className="size-4 text-muted-foreground" />
                    ) : (
                      <ChevronRightIcon className="size-4 text-muted-foreground" />
                    )}
                  </SidebarMenuButton>
                ) : (
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                    className="data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:hover:bg-primary/90"
                  >
                    <Link href={item.href}>
                      {item.icon}
                      <span>{t(item.labelKey)}</span>
                    </Link>
                  </SidebarMenuButton>
                )}
                {item.href === "/setting" && settingsOpen ? (
                  <SidebarMenuSub>
                    {SETTINGS_CHILDREN.map((child) => (
                      <SidebarMenuSubItem key={child.href}>
                        <SidebarMenuSubButton
                          asChild
                          isActive={pathname === child.href}
                          className="data-[active=true]:bg-primary data-[active=true]:text-primary-foreground data-[active=true]:hover:bg-primary/90"
                        >
                          <Link href={child.href}>
                            {child.icon}
                            <span>{t(child.labelKey)}</span>
                          </Link>
                        </SidebarMenuSubButton>
                      </SidebarMenuSubItem>
                    ))}
                  </SidebarMenuSub>
                ) : null}
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarSeparator />
        <SidebarFooter className="px-3 pb-4">
          <div className="rounded-xl border border-sidebar-border bg-sidebar px-3 py-4 text-xs text-sidebar-foreground/70">
            {t("common.needHelp")}
          </div>
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      <SidebarInset>
        <div className="flex items-center justify-between border-b border-border px-6 py-4">
          <div className="flex items-center gap-3">
            <SidebarTrigger />
            <div>
              <p className="text-xs text-muted-foreground">
                {sectionLabel ?? t("common.dashboard")}
              </p>
              <h1 className="text-lg font-semibold">{title}</h1>
              {subtitle ? (
                <p className="text-xs text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitch />
            <div className="relative" ref={menuRef}>
              <button
                type="button"
                className="flex size-9 items-center justify-center rounded-full border border-border bg-background text-sm font-semibold text-foreground shadow-sm"
                onClick={() => setMenuOpen((open) => !open)}
                aria-haspopup="menu"
                aria-expanded={menuOpen}
              >
                AD
              </button>
              {menuOpen ? (
                <div className="absolute right-0 top-11 z-20 w-40 rounded-xl border border-border bg-background p-2 shadow-lg">
                  <button
                    type="button"
                    className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm hover:bg-muted"
                    onClick={() => {
                      setMenuOpen(false)
                      setLogoutOpen(true)
                    }}
                  >
                    <LogOutIcon className="size-4" />
                    {t("common.logout")}
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </div>

        {children}
      </SidebarInset>
      <Dialog open={logoutOpen} onOpenChange={setLogoutOpen}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>{t("common.logout")}</DialogTitle>
            <DialogDescription>{t("common.logoutConfirm")}</DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2 sm:gap-0">
            <DialogClose asChild>
              <button
                type="button"
                className="inline-flex h-8 items-center justify-center rounded-lg border border-border bg-background px-3 text-sm font-medium hover:bg-muted"
              >
                {t("customer.formCancel")}
              </button>
            </DialogClose>
              <button
              type="button"
              className="inline-flex h-8 items-center justify-center rounded-lg bg-primary px-3 text-sm font-medium text-primary-foreground hover:bg-primary/90"
              onClick={() => {
                setLogoutOpen(false)
                // Clear user data from localStorage
                localStorage.removeItem("access_token")
                localStorage.removeItem("user")
                localStorage.removeItem("user_email")
                localStorage.removeItem("user_token")
                window.location.href = "/"
              }}
            >
              {t("common.logout")}
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  )
}
