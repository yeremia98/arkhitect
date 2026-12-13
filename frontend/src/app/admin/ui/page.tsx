"use client"

import { useState } from "react"
import Link from "next/link"
import {
  LayoutDashboard,
  Type,
  Square,
  SquareStack,
  FormInput,
  ListChecks,
  Navigation,
  PanelLeftClose,
  PanelRight,
  Grip,
  Bell,
  Loader2,
  Image,
  Video,
  Link2,
  BookOpen,
  Menu,
  Columns3,
  Table2,
  SlidersHorizontal,
  SplitSquareHorizontal,
  PanelTop,
  PanelBottom,
  FileText,
  AlertTriangle,
  Info,
  CheckCircle2,
  ArrowLeftRight,
  ArrowLeft,
  ArrowRight,
  Search,
  Settings2,
  Palette,
  Eye,
  MousePointerClick,
  Download,
  Filter,
  RefreshCw,
  ChevronRight,
  Camera,
  Play,
  Star,
  GanttChartSquare,
  LayoutList,
  Tags,
  MessageSquare,
  ChevronLeft,
  ChevronUp,
  ChevronDown,
  CircleDot,
  Ribbon,
  Shirt,
  Sparkles,
  Monitor,
  Smartphone,
  Tablet,
  Maximize2,
  Minimize2,
  Sun,
  Moon,
  CheckSquare,
  Globe,
  Command,
  AlertOctagon,
  ArrowUpFromLine,
  Keyboard,
  Inbox,
  Upload,
  CalendarIcon,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"

interface ComponentCard {
  name: string
  description: string
  href: string
  icon: React.ReactNode
  variants?: number
  isNew?: boolean
  isCustom?: boolean
}

const categories: {
  title: string
  description: string
  icon: React.ReactNode
  items: ComponentCard[]
}[] = [
  {
    title: "Layout & Structure",
    description: "Container components for building page layouts",
    icon: <LayoutDashboard className="size-4" />,
    items: [
      { name: "Cards", description: "Content containers with header, body, footer", href: "/admin/ui/cards", icon: <SquareStack className="size-5" />, variants: 6 },
      { name: "Separator", description: "Visual divider between sections", href: "/admin/ui/cards", icon: <SplitSquareHorizontal className="size-5" />, variants: 2 },
    ],
  },
  {
    title: "Form Elements",
    description: "Input controls for data entry and user interaction",
    icon: <FormInput className="size-4" />,
    items: [
      { name: "Buttons", description: "Clickable actions with variants & sizes", href: "/admin/ui/buttons", icon: <MousePointerClick className="size-5" />, variants: 6 },
      { name: "Buttons Group", description: "Grouped button actions", href: "/admin/ui/buttons-group", icon: <Grip className="size-5" />, variants: 3 },
      { name: "Input", description: "Text input fields", href: "/admin/ui/buttons", icon: <FormInput className="size-5" />, variants: 4 },
      { name: "Textarea", description: "Multi-line text input", href: "/admin/ui/buttons", icon: <FileText className="size-5" />, variants: 2 },
      { name: "Select", description: "Dropdown selection", href: "/admin/ui/dropdowns", icon: <ListChecks className="size-5" />, variants: 3 },
      { name: "Checkbox & Switch", description: "Binary selection controls", href: "/admin/ui/buttons", icon: <CheckCircle2 className="size-5" />, variants: 3 },
      {
        name: "Form with Validation",
        description: "Form wrapper, fieldset, label, control, message, description — with error state styling",
        href: "/admin/ui/forms",
        icon: <CheckSquare className="size-5" />,
        variants: 6,
        isCustom: true,
        isNew: true,
      },
    ],
  },
  {
    title: "Navigation",
    description: "Navigation components for moving through the app",
    icon: <Navigation className="size-4" />,
    items: [
      {
        name: "Sidebar CA",
        description: "Full sidebar with accordion, depth hierarchy",
        href: "/admin",
        icon: <PanelLeftClose className="size-5" />,
        variants: 3,
        isCustom: true,
      },
      {
        name: "Sidebar ADG",
        description: "Mini bar + flyout panel, active highlight",
        href: "/admin",
        icon: <PanelRight className="size-5" />,
        variants: 3,
        isCustom: true,
      },
      {
        name: "Sidebar PCC",
        description: "Mini bar + mega tooltip, icon active state",
        href: "/admin",
        icon: <Menu className="size-5" />,
        variants: 3,
        isCustom: true,
      },
      {
        name: "Breadcrumbs",
        description: "Auto-generated breadcrumbs from pathname with icons",
        href: "/admin",
                icon: <ChevronRight className="size-5" />,
        variants: 1,
        isCustom: true,
        isNew: true,
      },
      { name: "Pagination", description: "Page navigation controls", href: "/admin/ui/pagination", icon: <ArrowLeft className="size-5" />, variants: 4 },
      { name: "Tabs & Accordions", description: "Tabbed & collapsible panels", href: "/admin/ui/tabs", icon: <Columns3 className="size-5" />, variants: 4 },
      {
        name: "Command Palette",
        description: "Cmd+K search dialog with keyboard navigation, page suggestions",
        href: "/admin/ui/command",
        icon: <Command className="size-5" />,
        variants: 1,
        isCustom: true,
        isNew: true,
      },
    ],
  },
  {
    title: "Data Display",
    description: "Components for presenting structured data",
    icon: <Table2 className="size-4" />,
    items: [
      { name: "Badge", description: "Status indicators & labels", href: "/admin/ui/badge", icon: <Tags className="size-5" />, variants: 8 },
      { name: "Avatar", description: "User & entity avatars", href: "/admin/ui/avatars", icon: <Camera className="size-5" />, variants: 5 },
      {
        name: "Data Table",
        description: "Search, sort, filter, export Excel/CSV/PDF, select rows, column visibility",
        href: "/admin/ui/data-table",
                  icon: <GanttChartSquare className="size-5" />,
        variants: 10,
        isCustom: true,
        isNew: true,
      },
      { name: "Table", description: "Base table layout", href: "/admin/ui/data-table", icon: <Table2 className="size-5" />, variants: 3 },
      { name: "List", description: "Styled list displays", href: "/admin/ui/list", icon: <LayoutList className="size-5" />, variants: 4 },
      {
        name: "Empty State",
        description: "Placeholder UI for empty data with icon, title, description, action",
        href: "/admin/ui/empty",
        icon: <Inbox className="size-5" />,
        variants: 3,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Filter Panel",
        description: "Column filter (select/text/number/date/boolean) with reset",
        href: "/admin/ui/data-table",
        icon: <Filter className="size-5" />,
        variants: 5,
        isCustom: true,
        isNew: true,
      },
      {
        name: "File Upload",
        description: "Drag & drop upload with preview, progress bar, status indicators",
        href: "/admin/ui/file-upload",
        icon: <Upload className="size-5" />,
        variants: 3,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Date Picker",
        description: "Single date & range picker with month navigation",
        href: "/admin/ui/date-picker",
        icon: <CalendarIcon className="size-5" />,
        variants: 2,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Color Picker",
        description: "27 presets + custom color with native picker",
        href: "/admin/ui/color-picker",
        icon: <Palette className="size-5" />,
        variants: 2,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Rich Text Editor",
        description: "WYSIWYG editor with TipTap, toolbar with formatting options",
        href: "/admin/ui/rich-text",
        icon: <FileText className="size-5" />,
        variants: 1,
        isCustom: true,
        isNew: true,
      },
    ],
  },
  {
    title: "Feedback & Overlay",
    description: "Alerts, notifications, and overlay components",
    icon: <Bell className="size-4" />,
    items: [
      { name: "Alerts", description: "Success, error, warning, info boxes", href: "/admin/ui/alerts", icon: <AlertTriangle className="size-5" />, variants: 5 },
      { name: "Notifications", description: "Toast & notification banners", href: "/admin/ui/notifications", icon: <Bell className="size-5" />, variants: 4 },
      { name: "Progress", description: "Progress bar with label & animation", href: "/admin/ui/progress", icon: <SlidersHorizontal className="size-5" />, variants: 3 },
      { name: "Spinners", description: "Loading spinner animations", href: "/admin/ui/spinners", icon: <Loader2 className="size-5" />, variants: 6 },
      { name: "Skeleton", description: "Content placeholder loading", href: "/admin/ui/spinners", icon: <Square className="size-5" />, variants: 4 },
      {
        name: "Navigation Progress",
        description: "Top progress bar on route change, triggered by link clicks",
        href: "/admin",
        icon: <RefreshCw className="size-5" />,
        variants: 2,
        isCustom: true,
      },
      {
        name: "Content Skeleton",
        description: "Center content overlay during navigation, solid background",
        href: "/admin",
        icon: <PanelTop className="size-5" />,
        variants: 2,
        isCustom: true,
      },
      {
        name: "Modals & Drawers",
        description: "9 sizes, scrollable, slide/zoom animations, header/body/footer",
        href: "/admin/ui/modals",
        icon: <Maximize2 className="size-5" />,
        variants: 9,
        isCustom: true,
      },
      { name: "Dialog", description: "Base dialog primitive", href: "/admin/ui/modals", icon: <MessageSquare className="size-5" />, variants: 4 },
      { name: "Sheet", description: "Slide-out side panel", href: "/admin/ui/modals", icon: <PanelRight className="size-5" />, variants: 4 },
      { name: "Tooltips", description: "Hover & focus tooltips", href: "/admin/ui/tooltips", icon: <Eye className="size-5" />, variants: 4 },
      { name: "Dropdowns & Popovers", description: "Menu & popover overlays", href: "/admin/ui/dropdowns", icon: <ChevronDown className="size-5" />, variants: 5 },
      { name: "Ribbons", description: "Corner ribbon decorations", href: "/admin/ui/ribbons", icon: <Ribbon className="size-5" />, variants: 4 },
      {
        name: "Toast Notifications",
        description: "Success/error/warning/info toasts with auto-dismiss, bottom-right stack",
        href: "/admin/ui/toast",
        icon: <Bell className="size-5" />,
        variants: 4,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Confirm Dialog",
        description: "Promise-based confirm API, 4 variants (danger/warning/info/success), async loading, backdrop blur",
        href: "/admin/ui/confirm",
        icon: <AlertOctagon className="size-5" />,
        variants: 4,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Scroll to Top",
        description: "Floating button appears on scroll, smooth scroll to top of main content",
        href: "/admin",
        icon: <ArrowUpFromLine className="size-5" />,
        variants: 1,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Keyboard Shortcuts",
        description: "Press ? to open shortcuts modal, lists all global keyboard shortcuts",
        href: "/admin",
        icon: <Keyboard className="size-5" />,
        variants: 1,
        isCustom: true,
        isNew: true,
      },
      {
        name: "Theme Customizer",
        description: "Side panel for sidebar mode, color scheme, appearance, collapse toggle",
        href: "/admin",
        icon: <Palette className="size-5" />,
        variants: 5,
        isCustom: true,
        isNew: true,
      },
    ],
  },
  {
    title: "Content & Media",
    description: "Components for displaying rich content and media",
    icon: <Image className="size-4" />,
    items: [
      { name: "Typography", description: "Text & heading style system", href: "/admin/ui/typography", icon: <Type className="size-5" />, variants: 8 },
      { name: "Images", description: "Image display & optimization", href: "/admin/ui/images", icon: <Image className="size-5" />, variants: 4 },
      { name: "Videos", description: "Video player & embeds", href: "/admin/ui/videos", icon: <Play className="size-5" />, variants: 3 },
      { name: "Links", description: "Styled link components", href: "/admin/ui/links", icon: <Link2 className="size-5" />, variants: 4 },
      { name: "Carousel", description: "Image & content sliders", href: "/admin/ui/carousel", icon: <ArrowRight className="size-5" />, variants: 3 },
    ],
  },
]

const allComponents = categories.flatMap(c => c.items)

export default function UIPage() {
  const [search, setSearch] = useState("")
  const [filterTag, setFilterTag] = useState<"all" | "custom" | "new">("all")

  const filtered = search
    ? allComponents.filter(
        c =>
          c.name.toLowerCase().includes(search.toLowerCase()) ||
          c.description.toLowerCase().includes(search.toLowerCase())
      )
    : filterTag === "custom"
      ? allComponents.filter(c => c.isCustom)
      : filterTag === "new"
        ? allComponents.filter(c => c.isNew)
        : allComponents

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-primary/5 via-primary/[0.02] to-background p-8">
        <div className="absolute -top-24 -right-24 size-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-16 -left-16 size-48 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Badge className="rounded-full bg-primary/10 text-primary text-xs border-primary/20">
              <Sparkles className="size-3 mr-1" />
              UI Kit Reference
            </Badge>
            <Badge variant="outline" className="rounded-full text-xs">
              v1.0
            </Badge>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">UI Components</h1>
          <p className="text-sm text-muted-foreground mt-2 max-w-2xl">
            Complete reference of all UI components, elements, and utilities available in this template.
            Each component includes live examples, variant demonstrations, and code snippets.
          </p>
          <div className="flex flex-wrap items-center gap-2 mt-4">
            <Badge className="rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50">
              {allComponents.length} Components
            </Badge>
            <Badge className="rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 border-violet-200 dark:border-violet-800/50">
              {categories.length} Categories
            </Badge>
            <Badge className="rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-200 dark:border-amber-800/50">
              {allComponents.filter(c => c.isCustom).length} Custom-built
            </Badge>
          </div>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/60 pointer-events-none" />
          <Input
            placeholder="Cari komponen..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="h-9 pl-9 text-sm"
          />
        </div>
        <div className="flex items-center gap-1.5">
          {(["all", "custom", "new"] as const).map(tag => (
            <Button
              key={tag}
              variant={filterTag === tag ? "default" : "outline"}
              size="sm"
              onClick={() => { setFilterTag(tag); setSearch("") }}
              className="h-8 text-xs capitalize"
            >
              {tag === "all" && "Semua"}
              {tag === "custom" && "Custom"}
              {tag === "new" && "Baru"}
            </Button>
          ))}
        </div>
      </div>

      {/* Results count */}
      {search && (
        <p className="text-xs text-muted-foreground">
          Menampilkan {filtered.length} dari {allComponents.length} komponen
        </p>
      )}

      {/* Categories */}
      {search
        ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map(comp => (
              <ComponentCardItem key={comp.name} item={comp} />
            ))}
          </div>
        )
        : (
          <div className="space-y-10">
            {categories.map(cat => {
              const catItems = cat.items
              if (catItems.length === 0) return null
              return (
                <section key={cat.title}>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="flex size-7 items-center justify-center rounded-lg bg-primary/10 text-primary">
                      {cat.icon}
                    </div>
                    <div>
                      <h2 className="text-sm font-semibold">{cat.title}</h2>
                      <p className="text-[11px] text-muted-foreground">{cat.description}</p>
                    </div>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {catItems.map(comp => (
                      <ComponentCardItem key={comp.name} item={comp} />
                    ))}
                  </div>
                </section>
              )
            })}
          </div>
        )}

      {/* Custom Components Highlight */}
      <Separator />
      <div className="rounded-2xl border bg-gradient-to-br from-violet-500/5 to-background p-6">
        <div className="flex items-center gap-2 mb-1">
          <Sparkles className="size-4 text-violet-500" />
          <h3 className="text-sm font-semibold">Custom-Built Components</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          Components built specifically for this template (not from shadcn/ui). These are fully customizable.
        </p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {allComponents.filter(c => c.isCustom).map(comp => (
            <Link key={comp.name} href={comp.href}>
              <Card className="group cursor-pointer border-violet-200/50 dark:border-violet-800/30 transition-all hover:border-violet-300 dark:hover:border-violet-700/50 hover:shadow-md hover:shadow-violet-500/5">
                <CardContent className="flex items-center gap-3 p-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-600 dark:bg-violet-900/30 dark:text-violet-400 group-hover:scale-110 transition-transform">
                    {comp.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-medium truncate">{comp.name}</span>
                      {comp.isNew && (
                        <Badge className="rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50 text-[9px] h-4 px-1.5">
                          NEW
                        </Badge>
                      )}
                    </div>
                    <p className="text-[11px] text-muted-foreground truncate mt-0.5">{comp.description}</p>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function ComponentCardItem({ item }: { item: ComponentCard }) {
  return (
    <Link href={item.href}>
      <Card className="group cursor-pointer transition-all hover:border-primary/30 hover:shadow-sm hover:shadow-primary/5">
        <CardContent className="flex items-start gap-3 p-4">
          <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary transition-colors">
            {item.icon}
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                {item.name}
              </span>
              {item.isNew && (
                <Badge className="rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800/50 text-[9px] h-4 px-1.5">
                  NEW
                </Badge>
              )}
              {item.isCustom && !item.isNew && (
                <Badge variant="outline" className="rounded-full text-[9px] h-4 px-1.5 border-violet-200 dark:border-violet-800/50 text-violet-500">
                  CUSTOM
                </Badge>
              )}
            </div>
            <p className="text-[11px] text-muted-foreground leading-snug mt-0.5 line-clamp-2">
              {item.description}
            </p>
            {item.variants && (
              <p className="text-[10px] text-muted-foreground/60 mt-1">
                {item.variants} varian
              </p>
            )}
          </div>
          <ChevronRight className="size-4 text-muted-foreground/30 group-hover:text-primary/50 group-hover:translate-x-0.5 transition-all mt-1 shrink-0" />
        </CardContent>
      </Card>
    </Link>
  )
}
