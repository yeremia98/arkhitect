"use client"

import { Heart, Star, MapPin, Users, Calendar, Clock, ShoppingCart, TrendingUp, ArrowUp, ArrowDown } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"

export default function CardsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Cards</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Card components for metrics, products, profiles, and content.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <div className="flex size-9 items-center justify-center rounded-lg bg-primary/10">
                <TrendingUp className="size-5 text-primary" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold">$45,231</p>
            <div className="mt-2 flex items-center gap-1.5 text-sm">
              <span className="flex items-center text-green-600 dark:text-green-400">
                <ArrowUp className="size-4" />
                12.5%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Active Users</p>
              <div className="flex size-9 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <Users className="size-5 text-green-600 dark:text-green-400" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold">2,350</p>
            <div className="mt-2 flex items-center gap-1.5 text-sm">
              <span className="flex items-center text-green-600 dark:text-green-400">
                <ArrowUp className="size-4" />
                8.2%
              </span>
              <span className="text-muted-foreground">from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Total Orders</p>
              <div className="flex size-9 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-900/30">
                <ShoppingCart className="size-5 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold">1,423</p>
            <div className="mt-2 flex items-center gap-1.5 text-sm">
              <span className="flex items-center text-green-600 dark:text-green-400">
                <ArrowUp className="size-4" />
                3.1%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-muted-foreground">Conversion Rate</p>
              <div className="flex size-9 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
                <TrendingUp className="size-5 text-red-600 dark:text-red-400" />
              </div>
            </div>
            <p className="mt-3 text-3xl font-bold">12.5%</p>
            <div className="mt-2 flex items-center gap-1.5 text-sm">
              <span className="flex items-center text-red-600 dark:text-red-400">
                <ArrowDown className="size-4" />
                0.4%
              </span>
              <span className="text-muted-foreground">from last month</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <Card>
          <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-950/40 dark:to-blue-900/40">
            <ShoppingCart className="size-12 text-blue-400 dark:text-blue-300" />
          </div>
          <CardHeader>
            <CardTitle>Wireless Headphones</CardTitle>
            <CardDescription>Noise cancelling, Bluetooth 5.3</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <span className="text-lg font-bold">$129.99</span>
              <div className="flex items-center gap-0.5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={`size-3.5 ${i < 4 ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/30"}`} />
                ))}
                <span className="ml-1 text-xs text-muted-foreground">(4.0)</span>
              </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
              <ShoppingCart className="mr-1.5 size-4" />
              Add to Cart
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader className="items-center text-center">
            <Avatar size="lg" className="size-16">
              <AvatarFallback className="text-lg">JD</AvatarFallback>
            </Avatar>
            <div>
              <CardTitle>Jane Doe</CardTitle>
              <CardDescription>Senior Product Designer</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="text-center">
            <div className="flex items-center justify-center gap-1 text-sm text-muted-foreground">
              <MapPin className="size-3.5" />
              San Francisco, CA
            </div>
            <div className="mt-4 flex justify-center gap-6">
              <div className="text-center">
                <p className="text-sm font-semibold">2.4k</p>
                <p className="text-xs text-muted-foreground">Posts</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold">18.5k</p>
                <p className="text-xs text-muted-foreground">Followers</p>
              </div>
              <div className="text-center">
                <p className="text-sm font-semibold">1.2k</p>
                <p className="text-xs text-muted-foreground">Following</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="gap-2">
            <Button className="flex-1">Follow</Button>
            <Button variant="outline" className="flex-1">Message</Button>
          </CardFooter>
        </Card>

        <Card>
          <div className="flex aspect-[16/9] items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-950/40 dark:to-pink-950/40">
            <Calendar className="size-12 text-purple-400 dark:text-purple-300" />
          </div>
          <CardHeader>
            <div className="mb-2">
              <Badge variant="secondary">Technology</Badge>
            </div>
            <CardTitle>Getting Started with Next.js 15</CardTitle>
            <CardDescription className="line-clamp-2">
              Learn how to build modern web applications with the latest features from the Next.js team.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Avatar size="sm">
                <AvatarFallback>AK</AvatarFallback>
              </Avatar>
              <span>Alex Kim</span>
              <span>•</span>
              <Clock className="size-3" />
              <span>May 15, 2026</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-amber-100 to-orange-100 dark:from-amber-950/40 dark:to-orange-950/40">
            <Heart className="size-12 text-amber-400 dark:text-amber-300" />
          </div>
          <CardHeader>
            <div className="mb-2">
              <Badge>Health & Wellness</Badge>
            </div>
            <CardTitle>10 Tips for Better Sleep</CardTitle>
            <CardDescription className="line-clamp-2">
              Improve your sleep quality with these simple lifestyle changes and routines.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Avatar size="sm">
                <AvatarFallback>SR</AvatarFallback>
              </Avatar>
              <span>Sarah Roberts</span>
              <span>•</span>
              <Clock className="size-3" />
              <span>Jun 2, 2026</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
