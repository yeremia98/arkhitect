export interface NavSubItem {
  label: string
  href: string
  badge?: string
  description?: string
  children?: NavSubItem[]
}

export interface NavSubSubItem extends NavSubItem {}

export interface NavItem {
  label: string
  href?: string
  icon: string
  badge?: string
  children?: NavSubItem[]
}

export const sidebarNav: { section: string; items: NavItem[] }[] = [
  {
    section: "DASHBOARDS",
    items: [
      {
        label: "Core Dashboards",
        icon: "LayoutDashboard",
        children: [
          { label: "Analytics", href: "/admin" },
          { label: "E-Commerce", href: "/admin/ecommerce" },
          { label: "CRM", href: "/admin/crm" },
          { label: "Marketing", href: "/admin/marketing" },
        ],
      },
      {
        label: "Financial",
        icon: "DollarSign",
        children: [
          { label: "Sales", href: "/admin/sales" },
          { label: "Finance", href: "/admin/finance" },
          { label: "Stocks", href: "/admin/stocks" },
        ],
      },
      {
        label: "Operations",
        icon: "Briefcase",
        children: [
          { label: "HRM / Crypto", href: "/admin/hrm" },
          { label: "SaaS", href: "/admin/saas" },
          { label: "Logistics", href: "/admin/logistics" },
        ],
      },
      {
        label: "AI",
        icon: "Brain",
        badge: "New",
        children: [
          { label: "AI Overview", href: "/admin/ai" },
        ],
      },
    ],
  },

  {
    section: "PROJECT",
    items: [
      {
        label: "Projects",
        icon: "FolderKanban", // Atau gunakan "Briefcase" / "Folder"
        children: [
          {
            label: "Kategori Project",
            href: "/admin/project-categories",
            description: "Kelola data master kategori project",
          },
          {
            label: "Daftar Project",
            href: "/admin/projects",
            description: "Kelola daftar dan status project",
          },
        ],
      },
    ],
  },

  {
    section: "APPS",
    items: [
      {
        label: "Communication",
        icon: "MessageSquare",
        children: [
          { label: "Calendar", href: "/admin/calendar" },
          { label: "Chat", href: "/admin/chat" },
          { label: "Mail / Inbox", href: "/admin/mail" },
          { label: "Notifications", href: "/admin/notifications", description: "Notification history & preferences" },
        ],
      },
      {
        label: "Tasks",
        icon: "ListTodo",
        children: [
          { label: "Task List", href: "/admin/tasks/list", description: "Browse, filter & manage all tasks" },
          { label: "Kanban", href: "/admin/kanban", description: "Visualize workflow with drag & drop" },
        ],
      },
      {
        label: "File Manager",
        icon: "Folder",
        children: [
          { label: "Browse Files", href: "/admin/file-manager" },
        ],
      },
      {
        label: "Invoices",
        icon: "FileText",
        children: [
          { label: "Invoice List", href: "/admin/invoices/list", description: "View all invoices & payment status" },
          { label: "Invoice Detail", href: "/admin/invoices/detail", description: "Preview & print individual invoice" },
          { label: "Create Invoice", href: "/admin/invoices/create", description: "Generate new invoice & send" },
        ],
      },
      {
        label: "Support Tickets",
        icon: "Headset",
        badge: "12",
        children: [
          { label: "Ticket List", href: "/admin/tickets", description: "Manage incoming support requests" },
          { label: "Ticket Reply", href: "/admin/tickets/reply", description: "Respond to customer tickets" },
        ],
      },
      {
        label: "Profile",
        icon: "UserCircle",
        children: [
          { label: "View Profile", href: "/admin/profile" },
        ],
      },
      {
        label: "Activity Feed",
        icon: "Activity",
        badge: "Live",
        children: [
          { label: "Live Activity", href: "/admin/activity", description: "Real-time system activity stream" },
        ],
      },
    ],
  },
  {
    section: "E-COMMERCE",
    items: [
      {
        label: "Point of Sales",
        icon: "ShoppingCart",
        children: [
          { label: "POS Cashier", href: "/admin/pos", description: "Modern POS system with cart & checkout" },
        ],
      },
      {
        label: "Products",
        icon: "Package",
        children: [
          { label: "All Products", href: "/admin/ecommerce/products" },
          { label: "Add Product", href: "/admin/ecommerce/products/add" },
        ],
      },
      {
        label: "Transactions",
        icon: "ArrowLeftRight",
        children: [
          { label: "Billing", href: "/admin/ecommerce/billing" },
          { label: "Transactions", href: "/admin/ecommerce/transactions" },
          { label: "Single Transaction", href: "/admin/ecommerce/transactions/single" },
        ],
      },
    ],
  },
  {
    section: "AI ASSISTANT",
    items: [
      {
        label: "Generators",
        icon: "Wand2",
        children: [
          { label: "Text Generator", href: "/admin/ai/text" },
          { label: "Image Generator", href: "/admin/ai/image" },
          { label: "Code Generator", href: "/admin/ai/code" },
          { label: "Video Generator", href: "/admin/ai/video" },
        ],
      },
      {
        label: "AI Settings",
        icon: "Cog",
        badge: "New",
        children: [
          { label: "Configure AI", href: "/admin/ai/settings" },
        ],
      },
    ],
  },
  {
    section: "FORMS",
    items: [
      {
        label: "Standard",
        icon: "Input",
        children: [
          { label: "Form Elements", href: "/admin/forms/elements" },
          { label: "Form Layouts", href: "/admin/forms/layouts" },
          { label: "Form Validation", href: "/admin/forms/validation" },
        ],
      },
      {
        label: "Advanced",
        icon: "Wand2",
        children: [
          { label: "Form Wizard", href: "/admin/forms/wizard" },
          { label: "Advanced Inputs", href: "/admin/forms/advanced" },
        ],
      },
    ],
  },
  {
    section: "TABLES",
    items: [
      {
        label: "Table Views",
        icon: "Table",
        children: [
          { label: "Basic Tables", href: "/admin/tables/basic" },
          { label: "DataTables", href: "/admin/tables/datatables" },
        ],
      },
    ],
  },
  {
    section: "UI ELEMENTS",
    items: [
      {
        label: "Elements",
        icon: "Box",
        children: [
          { label: "UI Kit", href: "/admin/ui", description: "Complete component reference & gallery" },
          { label: "Alerts", href: "/admin/ui/alerts", description: "Feedback & status notifications" },
          { label: "Buttons", href: "/admin/ui/buttons", description: "Interactive button components" },
          { label: "Buttons Group", href: "/admin/ui/buttons-group", description: "Grouped button actions" },
          { label: "Badge", href: "/admin/ui/badge", description: "Counters & status indicators" },
          { label: "Cards", href: "/admin/ui/cards", description: "Content container components" },
          { label: "Avatars", href: "/admin/ui/avatars", description: "User & entity avatars" },
          { label: "Images", href: "/admin/ui/images", description: "Image display & optimization" },
          { label: "Links", href: "/admin/ui/links", description: "Navigation link components" },
          { label: "Breadcrumbs", href: "/admin/ui/breadcrumbs", description: "Hierarchical navigation" },
          { label: "Typography", href: "/admin/ui/typography", description: "Text & heading styles" },
          { label: "Form Validation", href: "/admin/ui/forms", description: "Form wrapper with error states" },
        ],
      },
      {
        label: "Components",
        icon: "Puzzle",
        children: [
          { label: "Tabs & Accordions", href: "/admin/ui/tabs", description: "Tabbed & collapsible content" },
          { label: "Modals & Drawers", href: "/admin/ui/modals", description: "Dialog overlays & side panels" },
          { label: "Tooltips", href: "/admin/ui/tooltips", description: "Hover & focus tooltip info" },
          { label: "Dropdowns & Popovers", href: "/admin/ui/dropdowns", description: "Menu & popover overlays" },
          { label: "Carousel", href: "/admin/ui/carousel", description: "Image & content sliders" },
          { label: "Pagination", href: "/admin/ui/pagination", description: "Page navigation controls" },
          { label: "List", href: "/admin/ui/list", description: "Styled list displays" },
          { label: "Videos", href: "/admin/ui/videos", description: "Video player & embeds" },
          { label: "Command Palette", href: "/admin/ui/command", description: "Cmd+K quick navigation" },
        ],
      },
      {
        label: "Data Display",
        icon: "Table",
        children: [
          { label: "Data Table", href: "/admin/ui/data-table", description: "Filter, pagination, export Excel/CSV/PDF" },
          { label: "Empty State", href: "/admin/ui/empty", description: "Placeholder when data is empty" },
          { label: "File Upload", href: "/admin/ui/file-upload", description: "Drag & drop upload with preview" },
          { label: "Date Picker", href: "/admin/ui/date-picker", description: "Single & range date picker" },
          { label: "Color Picker", href: "/admin/ui/color-picker", description: "Swatches & custom color picker" },
          { label: "Rich Text Editor", href: "/admin/ui/rich-text", description: "WYSIWYG TipTap editor" },
        ],
      },
      {
        label: "Utility",
        icon: "Wrench",
        children: [
          { label: "Notifications", href: "/admin/ui/notifications", description: "Toast & alert notifications" },
          { label: "Progress", href: "/admin/ui/progress", description: "Progress bar indicators" },
          { label: "Spinners", href: "/admin/ui/spinners", description: "Loading state animations" },
          { label: "Ribbons", href: "/admin/ui/ribbons", description: "Corner ribbon decorations" },
          { label: "Toast", href: "/admin/ui/toast", description: "Success/error/warning/info notifications" },
          { label: "Confirm Dialog", href: "/admin/ui/confirm", description: "Delete/save confirmation popup" },
        ],
      },
    ],
  },
  {
    section: "CHARTS",
    items: [
      {
        label: "Standard Charts",
        icon: "ChartBar",
        children: [
          { label: "Line Charts", href: "/admin/charts/line" },
          { label: "Area Charts", href: "/admin/charts/area" },
          { label: "Bar Charts", href: "/admin/charts/bar" },
        ],
      },
      {
        label: "Specialized",
        icon: "ChartPie",
        children: [
          { label: "Pie & Donut", href: "/admin/charts/pie" },
          { label: "Radial / Gauge", href: "/admin/charts/radial" },
        ],
      },
    ],
  },
  {
    section: "MAPS",
    items: [
      {
        label: "Map Views",
        icon: "Map",
        children: [
          { label: "Map", href: "/admin/maps/map" },
          { label: "Vector Map", href: "/admin/maps/vector" },
        ],
      },
    ],
  },
  {
    section: "PAGES",
    items: [
      {
        label: "General",
        icon: "File",
        children: [
          { label: "Settings", href: "/admin/settings" },
          { label: "User Management", href: "/admin/users", description: "CRUD with inline edit, search, filter" },
          { label: "Roles & Permissions", href: "/admin/roles", description: "RBAC management & permission matrix" },
          { label: "Pricing Tables", href: "/admin/pricing" },
          { label: "FAQ", href: "/admin/faq" },
          { label: "Help Center", href: "/admin/help-center", description: "Knowledge base & documentation" },
          { label: "Audit Log", href: "/admin/audit-log", description: "System activity & change tracking" },
          { label: "Report Builder", href: "/admin/reports", description: "Generate & export custom reports" },
          { label: "Imports & Exports", href: "/admin/imports-exports", description: "Bulk data import/export" },
          { label: "System Health", href: "/admin/system-health", description: "Monitor services & performance" },
        ],
      },
      {
        label: "Company",
        icon: "UserPlus",
        children: [
          { label: "Team / Staff", href: "/admin/team" },
          { label: "Timeline", href: "/admin/timeline" },
          { label: "Terms & Privacy", href: "/admin/terms" },
        ],
      },
      {
        label: "Integrations",
        icon: "Puzzle",
        badge: "New",
        children: [
          { label: "API Keys", href: "/admin/api-keys" },
          { label: "Integrations", href: "/admin/integrations" },
          { label: "Webhooks", href: "/admin/webhooks", description: "Manage webhook endpoints & logs" },
        ],
      },
      {
        label: "Utilities",
        icon: "Wrench",
        children: [
          { label: "Blank Page", href: "/admin/blank" },
          { label: "Maintenance", href: "/admin/maintenance" },
          { label: "Coming Soon", href: "/admin/coming-soon" },
        ],
      },
      {
        label: "Status Pages",
        icon: "CheckCircle",
        children: [
          { label: "Success", href: "/admin/success" },
          { label: "404 Error", href: "/admin/error-404" },
          { label: "500 Error", href: "/admin/error-500" },
          { label: "503 Error", href: "/admin/error-503" },
        ],
      },
    ],
  },
  {
    section: "MASTER DATA",
    items: [
      {
        label: "Company Structure",
        icon: "Building2",
        children: [
          {
            label: "Divisions",
            href: "/admin/master/divisions",
            description: "Manage company divisions",
            children: [
              { label: "Create Division", href: "/admin/master/divisions/create", description: "Add new division" },
              { label: "Division List", href: "/admin/master/divisions/list", description: "View all divisions" },
              { label: "Division Reports", href: "/admin/master/divisions/reports", description: "Division analytics" },
            ],
          },
          {
            label: "Departments",
            href: "/admin/master/departments",
            description: "Manage company departments",
            children: [
              { label: "Create Department", href: "/admin/master/departments/create", description: "Add new department" },
              { label: "Department List", href: "/admin/master/departments/list", description: "View all departments" },
              {
                label: "Department Settings",
                href: "/admin/master/departments/settings",
                description: "Configure department rules",
                children: [
                  { label: "Approval Flow", href: "/admin/master/departments/settings/approval", description: "Set approval hierarchy" },
                  { label: "Budget Limits", href: "/admin/master/departments/settings/budget", description: "Department budget caps" },
                  { label: "Working Hours", href: "/admin/master/departments/settings/hours", description: "Configure work schedule" },
                ],
              },
            ],
          },
          {
            label: "Job Positions",
            href: "/admin/master/positions",
            description: "Role & position management",
          },
        ],
      },
      {
        label: "Product Catalog",
        icon: "PackageSearch",
        children: [
          {
            label: "Categories",
            href: "/admin/master/categories",
            description: "Product categories",
            children: [
              { label: "Add Category", href: "/admin/master/categories/create", description: "New product category" },
              { label: "Category Tree", href: "/admin/master/categories/tree", description: "View hierarchy" },
            ],
          },
          {
            label: "Product Items",
            href: "/admin/master/products",
            description: "Manage product inventory",
            children: [
              { label: "Add Product", href: "/admin/master/products/create", description: "Register new product" },
              { label: "Product List", href: "/admin/master/products/list", description: "Browse all products" },
              {
                label: "Pricing",
                href: "/admin/master/products/pricing",
                description: "Price management",
                children: [
                  { label: "Price List", href: "/admin/master/products/pricing/list", description: "Standard pricing" },
                  { label: "Discount Rules", href: "/admin/master/products/pricing/discounts", description: "Discount configuration" },
                  { label: "Promo Packages", href: "/admin/master/products/pricing/promos", description: "Bundle & promo pricing" },
                  { label: "Tax Settings", href: "/admin/master/products/pricing/taxes", description: "Tax rate configuration" },
                ],
              },
              { label: "Stock Management", href: "/admin/master/products/stock", description: "Inventory tracking" },
              { label: "Product Reports", href: "/admin/master/products/reports", description: "Product analytics" },
            ],
          },
        ],
      },
      {
        label: "User Management",
        icon: "Users",
        children: [
          { label: "All Users", href: "/admin/users", description: "Manage users, roles & permissions" },
        ],
      },
      {
        label: "Customer Data",
        icon: "Contact",
        children: [
          {
            label: "Customer List",
            href: "/admin/master/customers",
            description: "View all customers",
            children: [
              { label: "Active Customers", href: "/admin/master/customers/active", description: "Currently active" },
              { label: "Inactive Customers", href: "/admin/master/customers/inactive", description: "Archived customers" },
              { label: "Customer Groups", href: "/admin/master/customers/groups", description: "Group management" },
            ],
          },
          { label: "Vendors", href: "/admin/master/vendors", description: "Supplier management" },
          { label: "Contacts", href: "/admin/master/contacts", description: "Contact directory" },
        ],
      },
      {
        label: "Accounting",
        icon: "BookOpen",
        children: [
          { label: "Chart of Accounts", href: "/admin/master/accounts", description: "Account listing" },
          { label: "Journal Types", href: "/admin/master/journals", description: "Journal configuration" },
          {
            label: "Tax Configuration",
            href: "/admin/master/taxes",
            description: "Tax setup",
            children: [
              { label: "PPN (VAT)", href: "/admin/master/taxes/ppn", description: "Value added tax" },
              { label: "PPh (Income)", href: "/admin/master/taxes/pph", description: "Income tax" },
              { label: "Tax Reports", href: "/admin/master/taxes/reports", description: "Tax filing reports" },
            ],
          },
          { label: "Fiscal Year", href: "/admin/master/fiscal", description: "Accounting period" },
        ],
      },
    ],
  },
  {
    section: "AUTH",
    items: [
      {
        label: "Sign In",
        icon: "LogIn",
        children: [
          { label: "Sign In (Split)", href: "/login" },
          { label: "Sign In (Center)", href: "/login/center" },
        ],
      },
      {
        label: "Registration",
        icon: "UserPlus",
        children: [
          { label: "Sign Up", href: "/register" },
        ],
      },
      {
        label: "Security",
        icon: "Shield",
        children: [
          { label: "Forgot Password", href: "/forgot-password" },
          { label: "Two-Step OTP", href: "/two-step" },
          { label: "Lock Screen", href: "/lock-screen" },
        ],
      },
    ],
  },
  {
    section: "LAYOUTS",
    items: [
      {
        label: "Layout Options",
        icon: "Columns2",
        children: [
          { label: "Layout One", href: "/admin/layouts/one" },
          { label: "Layout Two", href: "/admin/layouts/two" },
          { label: "Layout Three", href: "/admin/layouts/three" },
          { label: "Layout Four", href: "/admin/layouts/four" },
          { label: "Layout Five", href: "/admin/layouts/five" },
          { label: "Layout Six", href: "/admin/layouts/six" },
        ],
      },
    ],
  },
  {
    section: "OVERVIEW",
    items: [
      {
        label: "Overview",
        icon: "Eye",
        href: "/admin/overview",
      },
    ],
  },
]

export function isUrlActive(item: { href?: string; children?: NavSubItem[] }, pathname: string): boolean {
  if (item.href === pathname) return true
  if (item.children) {
    return item.children.some((child) => isUrlActive(child, pathname))
  }
  return false
}

export function findActiveSection(pathname: string): string | null {
  function hasMatch(items: NavSubItem[]): boolean {
    for (const item of items) {
      if (item.href === pathname) return true
      if (item.children && hasMatch(item.children)) return true
    }
    return false
  }
  for (const group of sidebarNav) {
    for (const item of group.items) {
      if (item.children && hasMatch(item.children)) return group.section
    }
  }
  return null
}
