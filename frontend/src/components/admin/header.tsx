"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import {
  Moon, Sun, Bell, Search, ChevronDown, LogOut, User, Settings, Command, Languages, Monitor,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuGroup,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useTheme, type ThemeMode } from "@/hooks/use-theme"
import { useSidebarMode } from "@/contexts/sidebar-context"
import { useI18n } from "@/contexts/i18n-context"
import { cn } from "@/lib/utils"
import Link from "next/link"

const NotificationCenter = dynamic(() => import("@/components/ui/notification-center").then(m => m.NotificationCenter))
const SearchDialog = dynamic(() => import("@/components/ui/search-dialog").then(m => m.SearchDialog))

const themeOptions: { value: ThemeMode; icon: typeof Sun; labelEn: string; labelId: string }[] = [
  { value: "light", icon: Sun, labelEn: "Light", labelId: "Terang" },
  { value: "dark", icon: Moon, labelEn: "Dark", labelId: "Gelap" },
  { value: "system", icon: Monitor, labelEn: "System", labelId: "Sistem" },
]

const langOptions: { value: "en" | "id"; label: string }[] = [
  { value: "en", label: "English" },
  { value: "id", label: "Indonesia" },
]

export default function Header() {
  const { mode: themeMode, theme: resolvedTheme, setTheme, mounted } = useTheme()
  const { mode, collapsed, toggleCollapsed } = useSidebarMode()
  const { lang, setLang } = useI18n()
  const [showNotif, setShowNotif] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setShowSearch(true) }
    }
    window.addEventListener("keydown", handleKey)
    return () => window.removeEventListener("keydown", handleKey)
  }, [])

  const getLabel = (en: string, id: string) => lang === "en" ? en : id

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-4 border-b border-border/60 bg-background/80 px-4 backdrop-blur-md lg:px-6">
      {mode === "corporate-administration" && (
        <button
          onClick={toggleCollapsed}
          className="hidden h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground lg:flex cursor-pointer"
          title={collapsed ? "Open sidebar" : "Close sidebar"}
        >
          <svg className="h-[18px] w-[18px]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        </button>
      )}
      <div className="relative lg:w-72">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          placeholder={lang === "en" ? "Search pages..." : "Cari halaman..."}
          className="h-9 w-48 rounded-lg border bg-muted/50 pl-9 pr-8 text-sm transition-all duration-300 ease-in-out focus-visible:ring-2 focus-visible:ring-primary/30 lg:w-full cursor-pointer"
          onFocus={(e) => { e.target.blur(); setShowSearch(true) }}
          readOnly
        />
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 hidden sm:flex items-center gap-0.5 rounded border border-border bg-muted/80 px-1 py-0.5 text-[9px] text-muted-foreground/50 font-medium pointer-events-none">
          <Command className="size-2.5" />K
        </kbd>
        <SearchDialog open={showSearch} onClose={() => setShowSearch(false)} />
      </div>

      <div className="ml-auto flex items-center gap-1.5">
        {/* Language dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 hover:scale-105 hover:text-foreground active:scale-95 cursor-pointer" title={lang === "en" ? "Language" : "Bahasa"}>
            <Languages className="h-[18px] w-[18px]" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-36">
            {langOptions.map((opt) => (
              <DropdownMenuItem
                key={opt.value}
                onClick={() => setLang(opt.value)}
                className={cn(
                  "cursor-pointer transition-colors",
                  lang === opt.value && "bg-primary/10 text-primary font-medium"
                )}
              >
                {opt.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger
            className="flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 hover:scale-105 hover:text-foreground active:scale-95 cursor-pointer"
            suppressHydrationWarning
            title={getLabel("Theme", "Tema")}
          >
            {mounted ? (
              resolvedTheme === "dark" ? (
                <Moon className="h-[18px] w-[18px] transition-transform duration-500 hover:rotate-45" />
              ) : (
                <Sun className="h-[18px] w-[18px] transition-transform duration-500 hover:-rotate-12" />
              )
            ) : (
              <Sun className="h-[18px] w-[18px]" />
            )}
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuGroup>
              <DropdownMenuLabel>{getLabel("Theme", "Tema")}</DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            {themeOptions.map((opt) => {
              const Icon = opt.icon
              return (
                <DropdownMenuItem
                  key={opt.value}
                  onClick={() => setTheme(opt.value)}
                  className={cn(
                    "cursor-pointer transition-colors",
                    themeMode === opt.value && "bg-primary/10 text-primary font-medium"
                  )}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {getLabel(opt.labelEn, opt.labelId)}
                </DropdownMenuItem>
              )
            })}
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Notification bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotif(!showNotif)}
            className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground focus-visible:outline-none cursor-pointer"
          >
            <Bell className="h-[18px] w-[18px]" />
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-destructive opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-destructive" />
            </span>
          </button>
          <NotificationCenter open={showNotif} onClose={() => setShowNotif(false)} />
        </div>

        {/* Profile dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="ml-1 flex h-9 items-center gap-2 rounded-lg px-2 text-muted-foreground transition-all duration-200 hover:bg-muted hover:text-foreground focus-visible:outline-none cursor-pointer">
            <Avatar className="h-7 w-7 transition-transform duration-200 hover:scale-105">
              <AvatarFallback className="bg-primary text-[11px] font-medium text-primary-foreground">AD</AvatarFallback>
            </Avatar>
            <span className="hidden text-sm font-medium lg:inline">{lang === "en" ? "Admin" : "Admin"}</span>
            <ChevronDown className="hidden h-4 w-4 text-muted-foreground lg:block" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            <DropdownMenuGroup>
              <DropdownMenuLabel>{lang === "en" ? "My Account" : "Akun Saya"}</DropdownMenuLabel>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="transition-all duration-150 hover:bg-muted cursor-pointer">
              <User className="mr-2 h-4 w-4" />
              <Link href="/admin/profile">{lang === "en" ? "Profile" : "Profil"}</Link>
            </DropdownMenuItem>
            <DropdownMenuItem className="transition-all duration-150 hover:bg-muted cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              <Link href="/admin/settings">{lang === "en" ? "Settings" : "Pengaturan"}</Link>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="transition-all duration-150 hover:bg-muted cursor-pointer">
              <LogOut className="mr-2 h-4 w-4" />
              <Link href="/login">{lang === "en" ? "Sign Out" : "Keluar"}</Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
