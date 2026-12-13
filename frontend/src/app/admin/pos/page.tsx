"use client"

import { useState, useMemo, useCallback, useRef, useEffect } from "react"
import {
  Search,
  Plus,
  Minus,
  Trash2,
  ShoppingCart,
  CreditCard,
  Check,
  User,
  Percent,
  Package,
  Timer,
  X,
  Printer,
  ArrowLeft,
  ArrowRight,
  BadgeDollarSign,
  WalletCards,
  QrCode,
  Loader2,
  PartyPopper,
  Barcode,
  ShoppingBag,
  Banknote,
  Sparkles,
  RotateCcw,
  Receipt,
  Clock,
  Zap,
  Maximize2,
  Minimize2,
  UtensilsCrossed,
  Store,
  Truck,
  Star,
  TrendingUp,
  MessageSquare,
  CupSoda,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { getBusinessConfig, businessPresets, type BusinessConfig } from "@/lib/pos-config"

const iconMap: Record<string, React.ReactNode> = {
  Banknote: <Banknote className="size-5" />,
  WalletCards: <WalletCards className="size-5" />,
  QrCode: <QrCode className="size-5" />,
  UtensilsCrossed: <UtensilsCrossed className="size-3" />,
  Store: <Store className="size-3" />,
  Truck: <Truck className="size-3" />,
}

// ─── Types ───────────────────────────────────────────────

type OrderType = string

interface ProductSize {
  label: string
  price: number
}

interface Product {
  id: string
  name: string
  price: number
  originalPrice?: number
  category: string
  image: string
  badge?: { label: string; variant: "flash" | "new" | "recommended" | "promo" }
  sizes?: ProductSize[]
}

interface CartItem extends Product {
  qty: number
  selectedSize?: string
  note?: string
}

type PaymentMethod = string

interface FlyingItem {
  id: string
  image: string
  x: number
  y: number
  key: number
}

interface TransactionRecord {
  receiptNo: string
  total: number
  itemCount: number
  productIds: string[]
  timestamp: number
}

// ─── Mock Data ───────────────────────────────────────────

const businessPresetSlugs = ["cafe", "retail", "grosir"]

// ─── Helpers ─────────────────────────────────────────────

function formatPrice(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(n)
}

function generateReceiptNumber() {
  const d = new Date().toISOString().slice(0, 10).replace(/-/g, "")
  const r = Math.random().toString(36).substring(2, 8).toUpperCase()
  return `INV/${d}/${r}`
}

// ─── Component ───────────────────────────────────────────

export default function POSPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [cart, setCart] = useState<CartItem[]>([])
  const [discountType, setDiscountType] = useState<"percent" | "nominal">("percent")
  const [discountValue, setDiscountValue] = useState(0)
  const [customerName, setCustomerName] = useState("")
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cash")
  const [amountPaid, setAmountPaid] = useState("")
  const [checkoutStep, setCheckoutStep] = useState<"review" | "payment" | "success">("review")
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [receiptNo, setReceiptNo] = useState("")
  const [paymentLoading, setPaymentLoading] = useState(false)
  const [flyItems, setFlyItems] = useState<FlyingItem[]>([])
  const [cartBounce, setCartBounce] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)

  // Business config
  const [businessSlug, setBusinessSlug] = useState("cafe")
  const businessConfig = useMemo(() => getBusinessConfig(businessSlug), [businessSlug])
  const categories = businessConfig.categories
  const products = businessConfig.products

  // New features
  const [orderType, setOrderType] = useState<OrderType>("takeaway")
  const [tableNumber, setTableNumber] = useState("")
  const [orderNote, setOrderNote] = useState("")
  const [salesHistory, setSalesHistory] = useState<TransactionRecord[]>([])
  const [activeSize, setActiveSize] = useState<Record<string, string>>({})
  const flyCounter = useRef(0)
  const cartBadgeRef = useRef<HTMLDivElement>(null)
  const posRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const saved = localStorage.getItem("pos_business")
    if (saved) setBusinessSlug(saved)
  }, [])

  useEffect(() => {
    const slug = localStorage.getItem("pos_business") || "cafe"
    const cfg = getBusinessConfig(slug)
    setOrderType(cfg.orderTypes[0]?.id || "takeaway")
  }, [])

  useEffect(() => {
    try {
      const data = JSON.parse(localStorage.getItem("pos_sales") || "[]")
      setSalesHistory(data)
    } catch {}
  }, [])

  const switchBusiness = useCallback((slug: string) => {
    setBusinessSlug(slug)
    setActiveCategory("all")
    setCart([])
    setDiscountValue(0)
    setCustomerName("")
    setAmountPaid("")
    setCheckoutStep("review")
    setCheckoutOpen(false)
    localStorage.setItem("pos_business", slug)
  }, [])

  useEffect(() => {
    const handler = () => setIsFullscreen(!!document.fullscreenElement)
    document.addEventListener("fullscreenchange", handler)
    const tryFullscreen = () => {
      posRef.current?.requestFullscreen().catch(() => {})
      document.removeEventListener("click", tryFullscreen)
    }
    document.addEventListener("click", tryFullscreen, { once: true })
    return () => {
      document.removeEventListener("fullscreenchange", handler)
      document.removeEventListener("click", tryFullscreen)
    }
  }, [])

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await posRef.current?.requestFullscreen()
    } else {
      await document.exitFullscreen()
    }
  }

  const addToCart = useCallback((product: Product, size?: string, sourceRect?: DOMRect, qty: number = 1) => {
    const selectedSize = size || activeSize[product.id]
    const sizeConfig = product.sizes?.find(s => s.label === selectedSize)
    const price = sizeConfig?.price || product.price
    const cartId = product.id + (selectedSize ? `-${selectedSize}` : "")

    setCart(prev => {
      const existing = prev.find(c => (c.id + (c.selectedSize ? `-${c.selectedSize}` : "")) === cartId)
      if (existing) return prev.map(c => c.id === existing.id && c.selectedSize === existing.selectedSize ? { ...c, qty: c.qty + qty } : c)
      return [...prev, { ...product, price, qty, selectedSize, note: "" }]
    })

    if (cartBadgeRef.current) {
      const dstRect = cartBadgeRef.current.getBoundingClientRect()
      const key = ++flyCounter.current
      const startX = sourceRect ? sourceRect.left + sourceRect.width / 2 - 14 : dstRect.left - 100 + Math.random() * 60
      const startY = sourceRect ? sourceRect.top + sourceRect.height / 2 - 14 : dstRect.top - 60 + Math.random() * 40
      setFlyItems(prev => [...prev, {
        id: cartId, image: product.image,
        x: startX, y: startY, key,
      }])
      setTimeout(() => {
        setFlyItems(prev => prev.filter(f => f.key !== key))
        setCartBounce(true)
        setTimeout(() => setCartBounce(false), 500)
      }, 1350)
    }
  }, [activeSize])

  const getCartId = (item: CartItem) => item.id + (item.selectedSize ? `-${item.selectedSize}` : "")

  const updateQty = (cartId: string, delta: number) => {
    setCart(prev => prev.map(c => getCartId(c) === cartId ? { ...c, qty: Math.max(1, c.qty + delta) } : c))
  }

  const removeFromCart = (cartId: string) => {
    setCart(prev => prev.filter(c => getCartId(c) !== cartId))
  }

  const updateItemNote = (cartId: string, note: string) => {
    setCart(prev => prev.map(c => getCartId(c) === cartId ? { ...c, note } : c))
  }

  const clearCart = () => {
    setCart([])
    setDiscountValue(0)
    setDiscountType("percent")
    setCustomerName("")
    setOrderNote("")
    setTableNumber("")
  }

  const subtotal = useMemo(() => cart.reduce((sum, c) => sum + c.price * c.qty, 0), [cart])
  const discountAmount = useMemo(() => {
    if (discountType === "percent") return Math.round(subtotal * (discountValue / 100))
    return discountValue
  }, [subtotal, discountType, discountValue])
  const taxAmount = useMemo(() => {
    if (!businessConfig.tax) return 0
    return Math.round((subtotal - discountAmount) * businessConfig.tax.rate)
  }, [subtotal, discountAmount, businessConfig])
  const total = useMemo(() => subtotal - discountAmount + taxAmount, [subtotal, discountAmount, taxAmount])

  const paid = Number(amountPaid) || 0
  const change = paid - total
  const cartCount = cart.reduce((s, c) => s + c.qty, 0)

  const productFrequency = useMemo(() => {
    const freq: Record<string, number> = {}
    salesHistory.forEach(r => r.productIds.forEach(id => { freq[id] = (freq[id] || 0) + 1 }))
    return freq
  }, [salesHistory])

  const bestSellerIds = useMemo(() => {
    const threshold = Math.max(2, Math.ceil(salesHistory.length * 0.15))
    return new Set(Object.entries(productFrequency).filter(([, count]) => count >= threshold).map(([id]) => id))
  }, [productFrequency, salesHistory.length])

  const todaySales = useMemo(() => {
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    const todayRecords = salesHistory.filter(r => r.timestamp >= today.getTime())
    const totalTransactions = todayRecords.length
    const totalItems = todayRecords.reduce((s, r) => s + r.itemCount, 0)
    const totalRevenue = todayRecords.reduce((s, r) => s + r.total, 0)
    const avgOrder = totalTransactions > 0 ? Math.round(totalRevenue / totalTransactions) : 0
    return { totalTransactions, totalItems, totalRevenue, avgOrder }
  }, [salesHistory])

  const filteredProducts = useMemo(() => {
    return products
      .filter(p => {
        const matchCategory = activeCategory === "all" || p.category === activeCategory
        const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase())
        return matchCategory && matchSearch
      })
      .sort((a, b) => {
        const aBest = bestSellerIds.has(a.id)
        const bBest = bestSellerIds.has(b.id)
        if (aBest && !bBest) return -1
        if (!aBest && bBest) return 1
        return 0
      })
  }, [activeCategory, searchQuery, bestSellerIds, products])

  const handleOpenCheckout = (open: boolean) => {
    setCheckoutOpen(open)
    if (open) {
      setCheckoutStep("review")
      setPaymentMethod("cash")
      setAmountPaid("")
      setReceiptNo(generateReceiptNumber())
    }
  }

  const handlePay = () => {
    setPaymentLoading(true)
    setTimeout(() => {
      setPaymentLoading(false)
      setCheckoutStep("success")

      const record: TransactionRecord = {
        receiptNo,
        total,
        itemCount: cart.reduce((s, c) => s + c.qty, 0),
        productIds: cart.flatMap(c => Array(c.qty).fill(c.id)),
        timestamp: Date.now(),
      }
      const updated = [record, ...salesHistory].slice(0, 200)
      setSalesHistory(updated)
      localStorage.setItem("pos_sales", JSON.stringify(updated))
    }, 1500)
  }

  const handleNewTransaction = () => {
    clearCart()
    setCheckoutOpen(false)
  }

  // ─── Render ─────────────────────────────────────────

  return (
    <div ref={posRef} className={cn("flex -m-4 lg:-m-6 gap-0 overflow-hidden relative bg-muted/20", isFullscreen ? "h-screen" : "h-[calc(100vh-5rem)]")}>
      <style>{`
        @keyframes cartItemIn {
          from { opacity: 0; transform: translateX(-12px) scale(0.96); }
          to { opacity: 1; transform: translateX(0) scale(1); }
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes pulseRing {
          0% { transform: scale(1); opacity: 0.5; }
          100% { transform: scale(1.4); opacity: 0; }
        }
        @keyframes shimmer {
          0% { background-position: 200% 0; }
          100% { background-position: -200% 0; }
        }
        @keyframes flyPulse {
          0% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.2); opacity: 0.8; }
          100% { transform: scale(0.5); opacity: 0.3; }
        }
        .scrollbar-thin::-webkit-scrollbar { width: 4px; }
        .scrollbar-thin::-webkit-scrollbar-thumb { background: hsl(var(--border)); border-radius: 4px; }
        .scrollbar-thin::-webkit-scrollbar-track { background: transparent; }
        .no-spinner::-webkit-outer-spin-button,
        .no-spinner::-webkit-inner-spin-button { -webkit-appearance: none; margin: 0; }
        .no-spinner[type="number"] { -moz-appearance: textfield; }
      `}</style>

      {/* Fly Animation Overlay */}
      {flyItems.map(f => (
        <div
          key={f.key}
          className="fixed pointer-events-none z-[9999]"
          style={{ left: f.x, top: f.y, transition: "all 200ms" }}
          ref={el => {
            if (el && cartBadgeRef.current) {
              const dst = cartBadgeRef.current.getBoundingClientRect()
              requestAnimationFrame(() => {
                el.style.transition = "all 1200ms cubic-bezier(0.22, 1, 0.36, 1)"
                el.style.left = `${dst.left + dst.width / 2 - 14}px`
                el.style.top = `${dst.top + dst.height / 2 - 14}px`
                el.style.opacity = "0"
                el.style.transform = "scale(0.2) rotate(-10deg)"
              })
            }
          }}
        >
          <div className="flex size-9 items-center justify-center rounded-full bg-primary text-white shadow-lg shadow-primary/40 ring-2 ring-white/50 dark:ring-gray-900/50 overflow-hidden">
            <img src={f.image} alt="" className="size-full object-cover" />
          </div>
        </div>
      ))}

      {/* ── LEFT: Product Catalog ── */}
      <div className="flex flex-1 flex-col min-w-0 bg-background border-r border-border/50">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border/50 bg-background/95 backdrop-blur-sm px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="flex size-10 items-center justify-center rounded-xl bg-primary shadow-sm shadow-primary/20">
              <ShoppingBag className="size-[18px] text-primary-foreground" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-bold">{businessConfig.logo} {businessConfig.name}</h1>
                <span className="flex size-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <p className="text-[10px] text-muted-foreground/70">
                {new Date().toLocaleDateString("id-ID", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* Today's Sales Widget */}
            {todaySales.totalTransactions > 0 && (
              <div className="hidden lg:flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border border-emerald-500/15 px-3 py-1.5">
                <div className="flex size-7 items-center justify-center rounded-lg bg-emerald-500/15">
                  <TrendingUp className="size-3.5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="text-[10px] leading-tight">
                  <p className="font-semibold text-emerald-700 dark:text-emerald-400">{formatPrice(todaySales.totalRevenue)}</p>
                  <p className="text-emerald-600/60 dark:text-emerald-400/60">{todaySales.totalTransactions} transaksi</p>
                </div>
              </div>
            )}
            <div className="hidden sm:flex items-center gap-1.5 rounded-full bg-muted/70 px-3 py-1.5 text-[11px] text-muted-foreground">
              <Clock className="size-3" />
              <span className="tabular-nums font-medium">{new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" })}</span>
            </div>
            {/* Business Switcher */}
            <select
              value={businessSlug}
              onChange={e => switchBusiness(e.target.value)}
              className="flex items-center rounded-full bg-muted/70 px-3 py-1.5 text-[11px] font-medium text-muted-foreground border-none outline-none cursor-pointer appearance-none"
            >
              {Object.entries(businessPresets).map(([slug, cfg]) => (
                <option key={slug} value={slug}>{cfg.logo} {cfg.name}</option>
              ))}
            </select>
            <div className="flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-1.5 text-[10px] font-medium text-primary">
              <Zap className="size-3" />
              Online
            </div>
            <button
              onClick={toggleFullscreen}
              className="flex items-center justify-center size-8 rounded-xl bg-muted/60 cursor-pointer hover:bg-muted text-muted-foreground hover:text-foreground transition-all active:scale-90"
              title={isFullscreen ? "Keluar fullscreen" : "Fullscreen"}
            >
              {isFullscreen ? <Minimize2 className="size-3.5" /> : <Maximize2 className="size-3.5" />}
            </button>
          </div>
        </div>

        {/* Search + Category */}
        <div className="border-b border-border/30 bg-muted/20 px-5 py-3.5 space-y-3">
          <div className="relative group">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors pointer-events-none" />
            <Input
              placeholder="Cari menu..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="h-10 pl-10 pr-10 text-sm rounded-xl bg-background border-border/60 focus-visible:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary/10 transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground/30 hover:text-muted-foreground transition-colors cursor-pointer"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>
          <div className="flex gap-1.5 overflow-x-auto scrollbar-thin pb-0.5 -mx-1 px-1">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={cn(
                  "flex items-center gap-2 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-medium transition-all shrink-0 border cursor-pointer",
                  activeCategory === cat.id
                    ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20 scale-[1.02]"
                    : "bg-card text-muted-foreground border-border/60 hover:border-primary/30 hover:text-foreground hover:bg-muted/50"
                )}
              >
                <span className="text-sm">{cat.emoji}</span>
                <span>{cat.label}</span>
                <span className={cn(
                  "text-[10px] rounded-md px-1.5 py-0.5",
                  activeCategory === cat.id
                    ? "bg-primary-foreground/15 text-primary-foreground/70"
                    : "bg-muted-foreground/10 text-muted-foreground/60"
                )}>
                  {cat.id === "all" ? products.length : products.filter(p => p.category === cat.id).length}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="flex-1 overflow-y-auto scrollbar-thin p-5">
          {filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <div className="flex size-20 items-center justify-center rounded-2xl bg-muted/50 mb-5 ring-1 ring-border/30">
                <Package className="size-8 text-muted-foreground/25" />
              </div>
              <p className="text-sm font-semibold text-muted-foreground/70">Menu tidak ditemukan</p>
              <p className="text-[11px] text-muted-foreground/40 mt-1">Coba gunakan kata kunci lain</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
              {filteredProducts.map((product, idx) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAdd={addToCart}
                  isBestSeller={bestSellerIds.has(product.id)}
                  selectedSize={activeSize[product.id]}
                  onSizeChange={(id, size) => setActiveSize(prev => ({ ...prev, [id]: size }))}
                  style={{ animation: `fadeSlideUp 350ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 30}ms both` }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── RIGHT: Cart ── */}
      <div className="flex w-[520px] flex-col bg-background">
        {/* Cart Header */}
        <div className="flex items-center justify-between border-b border-border bg-background px-5 py-3.5">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className={cn(
                "flex size-9 items-center justify-center rounded-xl bg-muted transition-all duration-300",
                cartBounce && "bg-primary/10"
              )}>
                <ShoppingCart className={cn(
                  "size-[18px] text-muted-foreground transition-all duration-300",
                  cartBounce && "text-primary scale-110"
                )} />
              </div>
              {cartCount > 0 && (
                <div
                  ref={cartBadgeRef}
                  className="absolute -top-1.5 -right-1.5"
                >
                  <Badge
                    className={cn(
                      "rounded-full bg-primary text-primary-foreground text-[9px] h-4 min-w-[16px] px-1 border-0 shadow-sm transition-all duration-300",
                      cartBounce && "scale-125"
                    )}
                    style={{ transition: "transform 400ms cubic-bezier(0.34, 1.56, 0.64, 1)" }}
                  >
                    {cartCount}
                  </Badge>
                </div>
              )}
            </div>
            <div>
              <span className="text-sm font-semibold text-foreground">Pesanan</span>
              {cart.length > 0 && (
                <p className="text-[10px] text-muted-foreground">{cart.length} item</p>
              )}
            </div>
          </div>
          {cart.length > 0 && (
            <button
              onClick={clearCart}
              className="flex items-center gap-1.5 text-[11px] text-muted-foreground hover:text-destructive transition-all group px-2 py-1 rounded-lg hover:bg-destructive/5 cursor-pointer"
            >
              <RotateCcw className="size-3 group-hover:rotate-180 transition-transform duration-500" />
              Reset
            </button>
          )}
        </div>

        {/* Order Type + Customer */}
        <div className="border-b border-border bg-muted/20 px-4 py-2.5 space-y-2">
          {/* Order Type */}
          <div className="flex items-center gap-1">
            {businessConfig.orderTypes.map(ot => (
              <button
                key={ot.id}
                onClick={() => setOrderType(ot.id)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-[11px] font-medium transition-all cursor-pointer",
                  orderType === ot.id
                    ? "border-primary bg-primary/10 text-primary"
                    : "border-border text-muted-foreground hover:border-border hover:text-foreground bg-background"
                )}
              >
                {iconMap[ot.icon]}
                {ot.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            {businessConfig.orderTypes.some(ot => ot.id === "dine-in") && orderType === "dine-in" && (
              <div className="relative flex-1">
                <UtensilsCrossed className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground/50 pointer-events-none" />
                <Input
                  placeholder="No. Meja"
                  value={tableNumber}
                  onChange={e => setTableNumber(e.target.value)}
                  className="h-7 pl-8 text-[10px] rounded-lg bg-background border-border focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/20"
                />
              </div>
            )}
            <div className="relative flex-1">
              <User className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3 text-muted-foreground/50 pointer-events-none" />
              <Input
                placeholder="Nama pelanggan"
                value={customerName}
                onChange={e => setCustomerName(e.target.value)}
                className="h-7 pl-8 text-[10px] rounded-lg bg-background border-border focus-visible:border-primary/50 focus-visible:ring-1 focus-visible:ring-primary/20"
              />
            </div>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto scrollbar-thin bg-background">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center px-10">
              <div className="flex size-24 items-center justify-center rounded-2xl bg-muted/30 mb-5 ring-1 ring-border/20">
                <ShoppingCart className="size-9 text-muted-foreground/30" />
              </div>
              <p className="text-sm font-semibold text-muted-foreground">Belum ada pesanan</p>
              <p className="text-[11px] text-muted-foreground/60 mt-1.5 max-w-[180px] leading-relaxed">
                Klik menu di samping untuk menambahkan pesanan
              </p>
            </div>
          ) : (
            <div className="space-y-1.5 p-3">
              {cart.map((item, idx) => (
                <div key={getCartId(item)} className="space-y-0.5">
                  <div
                    className="relative flex items-center gap-2 rounded-xl bg-card border border-border shadow-sm py-2.5 pl-3 pr-2 transition-all group"
                    style={{ animation: `cartItemIn 350ms cubic-bezier(0.22, 1, 0.36, 1) ${idx * 40}ms both` }}
                >
                  {/* Color accent bar */}
                  <div className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-primary/30" />

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <p className="text-xs font-semibold text-foreground leading-snug truncate group-hover:whitespace-normal group-hover:overflow-visible group-hover:bg-background group-hover:shadow-sm group-hover:px-1.5 group-hover:py-0.5 group-hover:rounded-md group-hover:relative group-hover:z-10 group-hover:-translate-y-0.5" title={item.name}>
                        {item.name}
                      </p>
                      {item.selectedSize && (
                        <span className="text-[10px] text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md font-medium">{item.selectedSize}</span>
                      )}
                    </div>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center gap-0 bg-muted rounded-lg p-0.5 border border-border/50">
                    <button
                      onClick={() => updateQty(getCartId(item), -1)}
                      className="flex size-6 items-center justify-center rounded-md text-muted-foreground hover:bg-destructive hover:text-white transition-all active:scale-90 cursor-pointer"
                    >
                      <Minus className="size-3" />
                    </button>
                    <span className="w-7 text-center text-xs font-bold text-foreground tabular-nums">{item.qty}</span>
                    <button
                      onClick={() => updateQty(getCartId(item), 1)}
                      className="flex size-6 items-center justify-center rounded-md text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-all active:scale-90 cursor-pointer"
                    >
                      <Plus className="size-3" />
                    </button>
                  </div>

                  {/* Price */}
                  <div className="text-right min-w-[65px]">
                    <p className="text-xs font-bold text-foreground tabular-nums">{formatPrice(item.price * item.qty)}</p>
                    <p className="text-[9px] text-muted-foreground tabular-nums">@{formatPrice(item.price)}</p>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeFromCart(getCartId(item))}
                    className="flex size-6 items-center justify-center rounded-md text-muted-foreground/30 hover:text-destructive hover:bg-destructive/10 transition-all active:scale-90 opacity-0 group-hover:opacity-100 cursor-pointer"
                  >
                    <X className="size-3" />
                  </button>
                </div>
                {/* Item note */}
                <div className="flex items-center gap-1.5 pl-3 pr-2">
                  <input
                    placeholder="Catatan item..."
                    value={item.note || ""}
                    onChange={e => updateItemNote(getCartId(item), e.target.value)}
                    className="w-full bg-transparent text-[10px] text-muted-foreground placeholder:text-muted-foreground/30 outline-none border-none"
                  />
                </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Checkout Footer */}
        {cart.length > 0 && (
          <div className="border-t border-border bg-muted/30">
            {/* Order Note */}
            <div className="px-4 py-2.5 border-b border-border/50">
              <div className="flex items-center gap-2 rounded-lg bg-background border border-border/60 px-3 py-2 focus-within:border-primary/40 focus-within:ring-1 focus-within:ring-primary/10 transition-all">
                <MessageSquare className="size-3 text-muted-foreground/60 shrink-0" />
                <input
                  placeholder="Catatan pesanan (opsional)..."
                  value={orderNote}
                  onChange={e => setOrderNote(e.target.value)}
                  className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground/50 outline-none border-none"
                />
              </div>
            </div>

            {/* Discount */}
            <div className="px-4 py-2.5 border-b border-border/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <Percent className="size-3.5 text-muted-foreground/70" />
                  <span className="text-xs font-medium text-foreground">Diskon</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="flex items-center rounded-lg bg-background border border-border/60 p-0.5">
                    {(["percent", "nominal"] as const).map(t => (
                      <button
                        key={t}
                        onClick={() => setDiscountType(t)}
                        className={cn(
                          "px-2.5 py-0.5 text-xs font-medium rounded-md transition-all cursor-pointer",
                          discountType === t
                            ? "bg-primary text-primary-foreground shadow-sm"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {t === "percent" ? "%" : "Rp"}
                      </button>
                    ))}
                  </div>
                  <div className="relative">
                    <span className="absolute left-2.5 top-1/2 -translate-y-1/2 text-xs text-muted-foreground/60 pointer-events-none">
                      {discountType === "percent" ? "%" : "Rp"}
                    </span>
                    <Input
                      type="number"
                      min={0}
                      value={discountValue || ""}
                      onChange={e => setDiscountValue(Math.max(0, Number(e.target.value) || 0))}
                      placeholder="0"
                      className={cn(
                        "h-8 text-xs text-right rounded-lg bg-background border border-border/60 focus-visible:border-primary/40 focus-visible:ring-1 focus-visible:ring-primary/10",
                        discountType === "percent" ? "w-24 pr-2 pl-6" : "w-36 pr-2 pl-7"
                      )}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="px-4 py-3 space-y-1.5 bg-background">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Subtotal</span>
                <span className="text-xs font-semibold text-foreground tabular-nums">{formatPrice(subtotal)}</span>
              </div>
              {discountValue > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Diskon {discountType === "percent" ? `(${discountValue}%)` : ""}</span>
                  <span className="text-xs font-semibold text-destructive tabular-nums">-{formatPrice(discountAmount)}</span>
                </div>
              )}
              {businessConfig.tax && (
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">{businessConfig.tax.label} {Math.round(businessConfig.tax.rate * 100)}%</span>
                  <span className="text-xs font-semibold text-foreground tabular-nums">{formatPrice(taxAmount)}</span>
                </div>
              )}
              <div className="my-2 border-t border-dashed border-border/60" />
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-foreground">Total</span>
                <span className="text-xl font-bold text-primary tabular-nums">{formatPrice(total)}</span>
              </div>
            </div>

            {/* Checkout Button */}
            <div className="p-4 pt-3 bg-background">
              <Dialog open={checkoutOpen} onOpenChange={handleOpenCheckout}>
                <DialogTrigger
                  disabled={cart.length === 0}
                  className="relative w-full h-12 gap-2.5 inline-flex items-center justify-center rounded-xl bg-primary text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/30 hover:shadow-primary/40 hover:bg-primary/90 active:scale-[0.98] disabled:opacity-30 disabled:shadow-none overflow-hidden cursor-pointer transition-all border-none outline-none"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.08)_50%,transparent_75%)] bg-[length:250%_250%] animate-shimmer pointer-events-none z-0" />
                  <span className="relative flex items-center gap-2 z-10">
                    <BadgeDollarSign className="size-[18px]" />
                    <span>Bayar</span>
                    {cart.length > 0 && (
                      <>
                        <span className="w-px h-4 bg-primary-foreground/20" />
                        <span className="tabular-nums font-bold">{formatPrice(total)}</span>
                      </>
                    )}
                  </span>
                </DialogTrigger>

              {/* ── CHECKOUT DIALOG ── */}
              <DialogContent container={posRef} className="max-w-lg !rounded-2xl p-0 gap-0 overflow-hidden">
                {checkoutStep === "review" && (
                  <>
                    <div className="px-6 pt-6 pb-4 border-b border-border/40 bg-muted/10">
                      <DialogTitle className="flex items-center gap-2.5">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                          <Receipt className="size-4 text-primary" />
                        </div>
                        <div>
                          <span className="text-sm font-bold">Review Pesanan</span>
                          <p className="text-[11px] text-muted-foreground/70 mt-0.5">Periksa kembali pesanan sebelum pembayaran</p>
                        </div>
                      </DialogTitle>
                    </div>

                    <div className="max-h-[35vh] overflow-y-auto scrollbar-thin px-6 py-4 space-y-2">
                      {cart.map(item => (
                        <div key={item.id} className="flex items-center justify-between py-1.5 group hover:bg-muted/20 -mx-2 px-2 rounded-lg transition-colors">
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="size-9 shrink-0 rounded-lg overflow-hidden bg-muted shadow-sm ring-1 ring-border/20">
                              <img src={item.image} alt={item.name} className="size-full object-cover" />
                            </div>
                            <div className="min-w-0">
                              <p className="text-xs font-medium truncate">{item.name}</p>
                              <p className="text-[10px] text-muted-foreground/60">{formatPrice(item.price)} x {item.qty}</p>
                            </div>
                          </div>
                          <span className="text-xs font-bold tabular-nums shrink-0 ml-3">
                            {formatPrice(item.price * item.qty)}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="px-6 py-4 border-t border-border/40 bg-muted/10 space-y-1.5">
                      <div className="flex justify-between text-xs"><span className="text-muted-foreground/70">Subtotal</span><span className="tabular-nums font-semibold">{formatPrice(subtotal)}</span></div>
                      {discountValue > 0 && <div className="flex justify-between text-xs"><span className="text-muted-foreground/70">Diskon</span><span className="tabular-nums font-semibold text-destructive">-{formatPrice(discountAmount)}</span></div>}
                      {businessConfig.tax && <div className="flex justify-between text-xs"><span className="text-muted-foreground/70">{businessConfig.tax.label} {Math.round(businessConfig.tax.rate * 100)}%</span><span className="tabular-nums font-semibold">{formatPrice(taxAmount)}</span></div>}
                      <div className="border-t border-dashed border-border/40 my-1.5" />
                      <div className="flex justify-between text-sm font-bold"><span>Total</span><span className="text-primary tabular-nums">{formatPrice(total)}</span></div>
                    </div>

                    <DialogFooter className="mx-0 px-6 py-5 bg-muted/20 border-t border-border/40 flex items-center justify-end gap-2 mb-0">
                      <DialogClose render={<Button variant="outline" className="rounded-xl" />}>
                        Batal
                      </DialogClose>
                      <Button onClick={() => setCheckoutStep("payment")} className="gap-1.5 rounded-xl">
                        Lanjut Bayar
                        <ArrowRight className="size-3.5" />
                      </Button>
                    </DialogFooter>
                  </>
                )}

                {checkoutStep === "payment" && (
                  <>
                    <div className="px-6 pt-6 pb-4 border-b border-border/40 bg-muted/10">
                      <DialogTitle className="flex items-center gap-2.5">
                        <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10">
                          <CreditCard className="size-4 text-primary" />
                        </div>
                        <div>
                          <span className="text-sm font-bold">Pembayaran</span>
                          <p className="text-[11px] text-muted-foreground/70 mt-0.5">Pilih metode pembayaran</p>
                        </div>
                      </DialogTitle>
                    </div>

                    <div className="px-6 py-5 space-y-5">
                      <div className="rounded-xl bg-gradient-to-br from-primary/5 to-primary/[0.02] border border-primary/10 p-5 text-center relative overflow-hidden">
                        <div className="absolute -top-8 -right-8 size-24 rounded-full bg-primary/[0.03] blur-2xl" />
                        <p className="text-[11px] text-muted-foreground/60 mb-1.5 font-medium tracking-wide uppercase">Total Pembayaran</p>
                        <p className="text-3xl font-bold text-primary tabular-nums tracking-tight">
                          {formatPrice(total)}
                        </p>
                        {customerName && (
                          <div className="inline-flex items-center gap-1.5 mt-3 rounded-full bg-primary/5 border border-primary/10 px-3.5 py-1">
                            <User className="size-3 text-primary/60" />
                            <span className="text-[10px] font-medium text-primary/80">{customerName}</span>
                          </div>
                        )}
                      </div>

                      <div>
                        <p className="text-[11px] font-semibold text-muted-foreground/70 mb-3 uppercase tracking-wide">Metode Pembayaran</p>
                        <div className="grid grid-cols-3 gap-2.5">
                          {businessConfig.paymentMethods.map(method => (
                            <button
                              key={method.id}
                              onClick={() => setPaymentMethod(method.id)}
                              className={cn(
                                "flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all cursor-pointer",
                                paymentMethod === method.id
                                  ? "border-primary bg-primary/5 shadow-md shadow-primary/10"
                                  : "border-border/50 hover:border-primary/30 hover:bg-muted/30"
                              )}
                            >
                              <div className={cn(
                                "flex size-11 items-center justify-center rounded-xl transition-all",
                                paymentMethod === method.id
                                  ? "bg-primary text-primary-foreground shadow-sm shadow-primary/20 scale-110"
                                  : "bg-muted/60 text-muted-foreground/60"
                              )}>
                                {iconMap[method.icon]}
                              </div>
                              <span className="text-xs font-semibold">{method.label}</span>
                              <span className="text-[9px] text-muted-foreground/50">{method.desc}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {paymentMethod === "cash" && (
                        <div className="space-y-2.5">
                          <label className="text-[11px] font-semibold text-muted-foreground/70 uppercase tracking-wide">Jumlah Dibayar</label>
                          <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xs text-muted-foreground/50 pointer-events-none font-semibold">Rp</span>
                            <Input
                              type="number"
                              placeholder="0"
                              value={amountPaid}
                              onChange={e => setAmountPaid(e.target.value)}
                              className="h-12 pl-10 text-base font-bold tabular-nums rounded-xl border-2 border-border/60 focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/10 no-spinner"
                            />
                          </div>

                          {/* Quick Cash Buttons */}
                          <div className="flex flex-wrap gap-1.5">
                            {businessConfig.quickCashAmounts.map(amt => (
                              <button
                                key={amt}
                                onClick={() => setAmountPaid(String(amt))}
                                className={cn(
                                  "px-3 py-1.5 text-[10px] font-semibold rounded-lg border transition-all cursor-pointer",
                                  Number(amountPaid) === amt
                                    ? "border-primary bg-primary/10 text-primary"
                                    : "border-border/40 bg-background/50 text-muted-foreground/60 hover:border-primary/30 hover:text-foreground"
                                )}
                              >
                                Rp{amt.toLocaleString("id-ID")}
                              </button>
                            ))}
                            <button
                              onClick={() => setAmountPaid(String(total))}
                              className="px-3 py-1.5 text-[10px] font-semibold rounded-lg border border-amber-200/60 bg-amber-50/50 text-amber-700 hover:bg-amber-100/50 dark:border-amber-900/30 dark:bg-amber-950/20 dark:text-amber-400 transition-all ml-auto cursor-pointer"
                            >
                              Pas
                            </button>
                          </div>

                          {paid > 0 && (
                            <div className={cn(
                              "flex items-center justify-between rounded-xl px-4 py-3 transition-all",
                              paid >= total
                                ? "bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/60 dark:border-emerald-900/30"
                                : "bg-amber-50 dark:bg-amber-950/20 border border-amber-200/60 dark:border-amber-900/30"
                            )}>
                              <div className="flex items-center gap-2.5">
                                <div className={cn(
                                  "flex size-7 items-center justify-center rounded-full",
                                  paid >= total ? "bg-emerald-500" : "bg-amber-500"
                                )}>
                                  {paid >= total ? (
                                    <Check className="size-3.5 text-white" />
                                  ) : (
                                    <span className="text-[10px] text-white font-bold">!</span>
                                  )}
                                </div>
                                <span className="text-xs text-muted-foreground/70">
                                  {paid >= total ? "Kembalian" : "Kurang"}
                                </span>
                              </div>
                              <span className={cn(
                                "text-base font-bold tabular-nums",
                                paid >= total ? "text-emerald-600 dark:text-emerald-400" : "text-amber-600 dark:text-amber-400"
                              )}>
                                {paid >= total ? formatPrice(change) : formatPrice(total - paid)}
                              </span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    <DialogFooter className="mx-0 px-6 py-5 bg-muted/20 border-t border-border/40 flex items-center justify-end gap-2 mb-0">
                      <Button variant="outline" onClick={() => setCheckoutStep("review")} className="gap-1.5 rounded-xl">
                        <ArrowLeft className="size-3.5" />
                        Kembali
                      </Button>
                      <Button
                        onClick={handlePay}
                        disabled={paymentLoading || (paymentMethod === "cash" && paid < total)}
                        className="gap-2 min-w-[140px] rounded-xl"
                      >
                        {paymentLoading ? (
                          <><Loader2 className="size-4 animate-spin" /> Memproses...</>
                        ) : (
                          <><Check className="size-4" /> {paymentMethod === "cash" ? "Bayar Tunai" : paymentMethod === "card" ? "Bayar Kartu" : "Bayar QRIS"}</>
                        )}
                      </Button>
                    </DialogFooter>
                  </>
                )}

                {checkoutStep === "success" && (
                  <>
                    <div className="flex flex-col items-center text-center px-6 py-10">
                      <div className="relative mb-6">
                        <div className="flex size-28 items-center justify-center rounded-full bg-gradient-to-br from-primary to-primary/80 shadow-xl shadow-primary/30">
                          <Check className="size-12 text-primary-foreground" />
                        </div>
                        <div className="absolute inset-0 rounded-full border-2 border-primary/30 animate-ping" style={{ animationDuration: "2s" }} />
                      </div>
                      <DialogTitle className="flex items-center gap-2 text-lg mb-1">
                        <PartyPopper className="size-5 text-primary" />
                        Pembayaran Berhasil
                      </DialogTitle>
                      <p className="text-3xl font-bold text-primary tabular-nums mt-2 tracking-tight">
                        {formatPrice(total)}
                      </p>
                      <p className="text-xs text-muted-foreground/60 mt-1">Total pembayaran</p>
                      {paymentMethod === "cash" && paid >= total && (
                        <div className="flex items-center gap-4 mt-4 text-xs bg-muted/50 rounded-full px-5 py-2">
                          <span className="text-muted-foreground/60">Tunai: <span className="tabular-nums font-medium text-foreground/70">{formatPrice(paid)}</span></span>
                          <span className="w-px h-3 bg-border/50" />
                          <span className="text-primary font-semibold">Kembali: <span className="tabular-nums">{formatPrice(change)}</span></span>
                        </div>
                      )}
                      <div className="flex items-center gap-2.5 mt-5 rounded-full bg-muted/60 border border-border/30 px-4 py-2">
                        <Barcode className="size-3.5 text-muted-foreground/40" />
                        <span className="text-[10px] text-muted-foreground/60 font-mono tracking-widest">{receiptNo}</span>
                      </div>
                    </div>

                    <DialogFooter className="mx-0 px-6 py-5 bg-muted/20 border-t border-border/40 flex items-center justify-end gap-2 mb-0">
                      <Button variant="outline" className="gap-2 flex-1 rounded-xl" onClick={() => window.print()}>
                        <Printer className="size-4" />
                        Cetak Struk
                      </Button>
                      <Button className="gap-2 flex-1 rounded-xl" onClick={handleNewTransaction}>
                        <Sparkles className="size-4" />
                        Transaksi Baru
                      </Button>
                    </DialogFooter>
                  </>
                )}
              </DialogContent>
            </Dialog>
          </div>
        </div>
        )}
      </div>
    </div>
  )
}

// ─── Product Card ────────────────────────────────────────

function ProductCard({
  product,
  onAdd,
  isBestSeller,
  selectedSize,
  onSizeChange,
  style,
}: {
  product: Product
  onAdd: (product: Product, size?: string, sourceRect?: DOMRect, qty?: number) => void
  isBestSeller: boolean
  selectedSize?: string
  onSizeChange: (id: string, size: string) => void
  style?: React.CSSProperties
}) {
  const currentSize = selectedSize || product.sizes?.[1]?.label
  const [qty, setQty] = useState(1)

  return (
    <div className="group relative flex flex-col rounded-xl border border-border/40 bg-card text-center overflow-hidden transition-all hover:border-primary/30 hover:shadow-md hover:shadow-primary/5 active:scale-[0.97]">
      {/* Image + Info overlay */}
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-t-xl bg-muted cursor-pointer"
        onClick={(e) => { setQty(1); onAdd(product, currentSize, e.currentTarget.getBoundingClientRect(), qty) }}
      >
        {isBestSeller && (
          <div className="absolute top-2 right-2 z-10 flex items-center gap-1 rounded-full bg-amber-400 shadow-lg shadow-amber-400/40 px-2.5 py-1 text-[9px] font-bold text-amber-900 dark:text-amber-950 uppercase tracking-wider">
            <Star className="size-2.5 fill-amber-900 dark:fill-amber-950" />
            Best
          </div>
        )}
        <img
          src={product.image}
          alt={product.name}
          className="size-full object-cover transition-all duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent rounded-t-2xl pointer-events-none" />

        {/* Ribbon badge */}
        {product.badge && (
          <div className={cn(
            "absolute top-2 left-0 z-10 px-3 py-1 text-[10px] font-bold text-white uppercase tracking-wider rounded-r-full shadow-lg",
            product.badge.variant === "flash" && "bg-red-500 shadow-red-500/40",
            product.badge.variant === "new" && "bg-blue-500 shadow-blue-500/40",
            product.badge.variant === "recommended" && "bg-purple-500 shadow-purple-500/40",
            product.badge.variant === "promo" && "bg-orange-500 shadow-orange-500/40",
          )}
            onClick={e => e.stopPropagation()}
          >
            {product.badge.label}
          </div>
        )}

      {/* Info di dalem image */}
        <div className="absolute inset-x-0 bottom-0 px-2 pb-2 pt-8 transition-all duration-300 group-hover:-translate-y-12 pointer-events-none">
          <span className="block text-[10px] font-semibold leading-snug text-white">
            {product.name}
          </span>
          <span className="block text-xs font-bold text-white/90 tabular-nums mt-0.5">
            {product.originalPrice ? (
              <>
                <span className="line-through text-white/40 text-[10px] mr-1.5">{formatPrice(product.originalPrice)}</span>
                {formatPrice(product.price)}
              </>
            ) : (
              formatPrice(product.price)
            )}
          </span>
        </div>

        {/* Add button */}
        <div className="absolute bottom-0 inset-x-0 flex items-stretch transition-all duration-300 translate-y-full group-hover:translate-y-0">
          <div className="flex items-center gap-0 bg-primary px-1.5">
            <button
              onClick={(e) => { e.stopPropagation(); setQty(Math.max(1, qty - 1)) }}
              className="flex size-6 items-center justify-center text-primary-foreground/70 hover:text-primary-foreground rounded-lg transition-all active:scale-90 cursor-pointer"
            >
              <Minus className="size-2.5" />
            </button>
            <span className="w-6 text-center text-[10px] font-bold text-primary-foreground tabular-nums">{qty}</span>
            <button
              onClick={(e) => { e.stopPropagation(); setQty(qty + 1) }}
              className="flex size-6 items-center justify-center text-primary-foreground/70 hover:text-primary-foreground rounded-lg transition-all active:scale-90 cursor-pointer"
            >
              <Plus className="size-2.5" />
            </button>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); setQty(1); onAdd(product, currentSize, e.currentTarget.getBoundingClientRect(), qty) }}
            className="flex-1 flex items-center justify-center gap-1 bg-primary text-primary-foreground text-[10px] font-semibold py-2 transition-all duration-200 hover:bg-primary/90 active:bg-primary/80 cursor-pointer"
          >
            <Plus className="size-3.5" />
            Tambah {qty > 1 ? `(${qty})` : ""}
          </button>
        </div>
      </div>

      {/* Size selector */}
      {product.sizes && product.sizes.length > 0 && (
        <div className="flex gap-1 px-1.5 pt-1.5 pb-1">
          {product.sizes.map(s => (
            <button
              key={s.label}
              onClick={(e) => { e.stopPropagation(); onSizeChange(product.id, s.label) }}
              className={cn(
                "flex-1 text-[9px] font-semibold py-1 rounded-lg transition-all cursor-pointer",
                currentSize === s.label
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-muted/60 text-muted-foreground/60 hover:text-foreground hover:bg-muted"
              )}
            >
              {s.label}
              <span className="block text-[8px] opacity-70">{formatPrice(s.price)}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
