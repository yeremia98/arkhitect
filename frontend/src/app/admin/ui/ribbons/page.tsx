"use client"

import { Star, Tag, Sparkles, Zap, Crown, Heart, Gift, Flame } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

const ribbonItems = [
  { text: "Popular", color: "bg-primary", position: "top-left" as const, icon: Star },
  { text: "New", color: "bg-green-500 dark:bg-green-600", position: "top-right" as const, icon: Sparkles },
  { text: "Sale", color: "bg-red-500 dark:bg-red-600", position: "top-left" as const, icon: Tag },
  { text: "Featured", color: "bg-purple-500 dark:bg-purple-600", position: "top-right" as const, icon: Crown },
  { text: "Best Seller", color: "bg-orange-500 dark:bg-orange-600", position: "top-left" as const, icon: Flame },
  { text: "Gift", color: "bg-pink-500 dark:bg-pink-600", position: "top-right" as const, icon: Gift },
  { text: "Premium", color: "bg-yellow-500 dark:bg-yellow-600", position: "top-left" as const, icon: Zap },
  { text: "Trending", color: "bg-blue-500 dark:bg-blue-600", position: "top-right" as const, icon: Heart },
]

export default function RibbonsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Ribbons</h1>
        <p className="text-sm text-muted-foreground mt-1">Decorative ribbon overlays for cards, products, and featured content.</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {ribbonItems.map((item) => {
          const isLeft = item.position === "top-left"
          return (
            <Card key={item.text} className="group relative overflow-hidden">
              <div
                className={`absolute ${isLeft ? "-left-10 top-3 -rotate-45" : "-right-10 top-3 rotate-45"} ${item.color} px-10 py-1 text-[10px] font-semibold uppercase tracking-wider text-white shadow-sm transition-transform group-hover:scale-105`}
              >
                <div className="flex items-center gap-1">
                  <item.icon className="size-3" />
                  {item.text}
                </div>
              </div>
              <CardContent className="flex flex-col items-center justify-center p-6 pt-12">
                <div className="mb-3 flex size-14 items-center justify-center rounded-full bg-muted">
                  <item.icon className="size-6 text-muted-foreground" />
                </div>
                <p className="font-medium">Product Name</p>
                <p className="text-sm text-muted-foreground">$49.99</p>
                <div className="mt-3 flex items-center gap-1">
                  {Array.from({ length: 5 }, (_, i) => (
                    <Star key={i} className={`size-3.5 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-muted"}`} />
                  ))}
                  <span className="ml-1 text-xs text-muted-foreground">(24)</span>
                </div>
                <Button size="sm" variant="outline" className="mt-4 w-full">Add to Cart</Button>
              </CardContent>
              <Badge className="absolute bottom-3 left-3" variant="outline">
                <Tag className="mr-1 size-3" />${(Math.random() * 20 + 5).toFixed(2)}
              </Badge>
            </Card>
          )
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ribbon Styles</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { text: "Corner Fold", color: "bg-primary", style: "clip-path-corner" },
            { text: "Banner", color: "bg-green-500 dark:bg-green-600", style: "banner" },
            { text: "Circle Badge", color: "bg-red-500 dark:bg-red-600", style: "circle" },
            { text: "Flag", color: "bg-blue-500 dark:bg-blue-600", style: "flag" },
          ].map((item) => (
            <div key={item.text} className="relative flex h-32 items-center justify-center rounded-lg border bg-gradient-to-br from-muted to-muted/50">
              {item.style === "clip-path-corner" && (
                <div className="absolute -left-8 -top-8 size-16 rotate-45 bg-primary" />
              )}
              {item.style === "banner" && (
                <div className="absolute left-0 top-4 bg-green-500 px-4 py-0.5 text-[10px] font-semibold uppercase text-white dark:bg-green-600">
                  {item.text}
                </div>
              )}
              {item.style === "circle" && (
                <div className="absolute -right-2 -top-2 flex size-10 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white dark:bg-red-600">
                  SALE
                </div>
              )}
              {item.style === "flag" && (
                <div className="absolute left-0 top-0 flex items-center bg-blue-500 px-3 py-1 text-[10px] font-semibold text-white before:absolute before:-right-3 before:border-y-8 before:border-l-8 before:border-y-transparent before:border-l-blue-500 dark:bg-blue-600 dark:before:border-l-blue-600">
                  {item.text}
                </div>
              )}
              <span className="text-xs text-muted-foreground">{item.text}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
