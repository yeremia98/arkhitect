import dynamic from "next/dynamic"
import Sidebar from "@/components/admin/sidebar"
import Header from "@/components/admin/header"
import NavigationProgress from "@/components/admin/navigation-progress"
import ContentSkeleton from "@/components/admin/content-skeleton"
import { SidebarModeProvider } from "@/contexts/sidebar-context"
import { RouteLoadingProvider } from "@/contexts/route-loading-context"
import { ToastProvider } from "@/contexts/toast-context"
import { I18nProvider } from "@/contexts/i18n-context"
import { ConfirmProvider } from "@/components/ui/confirm-dialog"
import { Breadcrumbs } from "@/components/ui/breadcrumbs"
import { ScrollToTop } from "@/components/ui/scroll-to-top"
import { TooltipProvider } from "@/components/ui/tooltip"
import { QueryProvider } from "@/lib/providers/query-provider"

const CommandPalette = dynamic(() => import("@/components/ui/command-palette").then(m => m.CommandPalette))
const KeyboardShortcuts = dynamic(() => import("@/components/ui/keyboard-shortcuts").then(m => m.KeyboardShortcuts))
const ThemeCustomizer = dynamic(() => import("@/components/ui/theme-customizer").then(m => m.ThemeCustomizer))

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarModeProvider>
      <QueryProvider>
      <RouteLoadingProvider>
      <I18nProvider>
        <ConfirmProvider>
          <ToastProvider>
            <TooltipProvider delayDuration={500}>
              <div className="flex h-screen overflow-hidden">
                <NavigationProgress />
                <Sidebar />
                <div className="flex flex-1 flex-col overflow-hidden relative">
                  <Header />
                  <ContentSkeleton />
                  <main className="flex-1 overflow-y-auto scrollbar-thin scroll-smooth p-4 lg:p-6">
                    <Breadcrumbs className="mb-4" />
                    {children}
                  </main>
                </div>
              </div>
              <CommandPalette />
              <ScrollToTop />
              <KeyboardShortcuts />
              <ThemeCustomizer />
            </TooltipProvider>
          </ToastProvider>
        </ConfirmProvider>
      </I18nProvider>
      </RouteLoadingProvider>
      </QueryProvider>
    </SidebarModeProvider>
  )
}
