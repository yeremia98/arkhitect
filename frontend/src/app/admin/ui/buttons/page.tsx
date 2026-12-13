"use client"

import { useState } from "react"
import {
  Heart,
  Mail,
  Bell,
  ShoppingCart,
  Loader2,
  Star,
  Settings,
  User,
  LogOut,
} from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function ButtonsPage() {
  const [loading, setLoading] = useState(false)

  const simulateLoading = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Buttons & Badges</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Button variants, sizes, states, and badge components.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Button Variants</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:bg-indigo-500 dark:hover:bg-indigo-600">
              Primary
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-xl hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600">
              Secondary
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
              Outline
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-600 bg-transparent hover:bg-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
              Ghost
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-indigo-600 bg-transparent hover:underline rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:text-indigo-400">
              Link
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-white bg-red-600 border border-transparent rounded-xl shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 dark:bg-red-500 dark:hover:bg-red-600">
              Destructive
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Button Sizes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-16 text-xs text-muted-foreground">Small</span>
            <button className="inline-flex items-center justify-center gap-1.5 px-3 py-1 text-xs font-semibold text-white bg-indigo-600 border border-transparent rounded-lg shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:bg-indigo-500 dark:hover:bg-indigo-600">
              Primary
            </button>
            <button className="inline-flex items-center justify-center gap-1.5 px-3 py-1 text-xs font-semibold text-slate-600 bg-white border border-slate-300 rounded-lg shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
              Outline
            </button>
            <button className="inline-flex items-center justify-center gap-1.5 px-3 py-1 text-xs font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-lg hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600">
              Secondary
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-16 text-xs text-muted-foreground">Default</span>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:bg-indigo-500 dark:hover:bg-indigo-600">
              Primary
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
              Outline
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-xl hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600">
              Secondary
            </button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span className="w-16 text-xs text-muted-foreground">Large</span>
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2 text-base font-semibold text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:bg-indigo-500 dark:hover:bg-indigo-600">
              Primary
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2 text-base font-semibold text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
              Outline
            </button>
            <button className="inline-flex items-center justify-center gap-2 px-5 py-2 text-base font-semibold text-slate-700 bg-slate-100 border border-slate-200 rounded-xl hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600">
              Secondary
            </button>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Loading State</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <button
            onClick={simulateLoading}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed dark:bg-indigo-500 dark:hover:bg-indigo-600"
          >
            {loading && <Loader2 className="size-4 animate-spin" />}
            {loading ? "Loading..." : "Click to Load"}
          </button>
          <button
            disabled
            className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm focus:outline-none opacity-50 cursor-not-allowed dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600"
          >
            <Loader2 className="size-4 animate-spin" />
            Loading
          </button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Icon Buttons</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <button className="inline-flex items-center justify-center size-9 text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:bg-indigo-500 dark:hover:bg-indigo-600">
            <Heart className="size-4" />
          </button>
          <button className="inline-flex items-center justify-center size-9 text-slate-700 bg-slate-100 border border-slate-200 rounded-xl hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-700 dark:border-gray-600 dark:hover:bg-gray-600">
            <Mail className="size-4" />
          </button>
          <button className="inline-flex items-center justify-center size-9 text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
            <Bell className="size-4" />
          </button>
          <button className="inline-flex items-center justify-center size-9 text-slate-600 bg-transparent hover:bg-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
            <Settings className="size-4" />
          </button>
          <button className="inline-flex items-center justify-center size-9 text-white bg-red-600 border border-transparent rounded-xl shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-all duration-200 dark:bg-red-500 dark:hover:bg-red-600">
            <LogOut className="size-4" />
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
            <ShoppingCart className="size-4" />
            Add to Cart
          </button>
          <button className="inline-flex items-center justify-center gap-2 px-4 py-1.5 text-sm font-semibold text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:bg-indigo-500 dark:hover:bg-indigo-600">
            <User className="size-4" />
            Profile
          </button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Button Group</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="inline-flex rounded-lg border shadow-sm dark:border-gray-700">
            <button className="inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 rounded-l-lg border-r border-slate-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 dark:border-gray-700">
              Left
            </button>
            <button className="inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 border-r border-slate-200 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700 dark:border-gray-700">
              Center
            </button>
            <button className="inline-flex items-center justify-center px-4 py-1.5 text-sm font-semibold text-slate-600 bg-white hover:bg-slate-50 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-inset focus:ring-indigo-500 transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:hover:bg-gray-700">
              Right
            </button>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <Card>
        <CardHeader>
          <CardTitle>Badge Variants</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold text-white bg-indigo-600 rounded-full dark:bg-indigo-500">
            Default
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold text-slate-700 bg-slate-100 rounded-full dark:text-gray-300 dark:bg-gray-700">
            Secondary
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold text-slate-600 bg-transparent border border-slate-300 rounded-full dark:text-gray-300 dark:border-gray-600">
            Outline
          </span>
          <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-semibold text-white bg-red-600 rounded-full dark:bg-red-500">
            Destructive
          </span>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Pill Badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-white bg-indigo-600 rounded-full dark:bg-indigo-500">
            Pill Default
          </span>
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-slate-700 bg-slate-100 rounded-full dark:text-gray-300 dark:bg-gray-700">
            Pill Secondary
          </span>
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-slate-600 bg-transparent border border-slate-300 rounded-full dark:text-gray-300 dark:border-gray-600">
            Pill Outline
          </span>
          <span className="inline-flex items-center px-3 py-1 text-xs font-semibold text-white bg-red-600 rounded-full dark:bg-red-500">
            Pill Destructive
          </span>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Status Badges</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-green-700 bg-green-100 rounded-full dark:text-green-400 dark:bg-green-900/30">
            <span className="size-1.5 rounded-full bg-green-500" />
            Success
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-yellow-700 bg-yellow-100 rounded-full dark:text-yellow-400 dark:bg-yellow-900/30">
            <span className="size-1.5 rounded-full bg-yellow-500" />
            Warning
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-white bg-red-600 rounded-full dark:bg-red-500">
            <span className="size-1.5 rounded-full bg-white/60" />
            Error
          </span>
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-slate-600 bg-transparent border border-slate-300 rounded-full dark:text-gray-300 dark:border-gray-600">
            <span className="size-1.5 rounded-full bg-blue-500" />
            Info
          </span>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Badge on Icon</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-6">
            <div className="relative">
              <button className="inline-flex items-center justify-center size-9 text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
                <Bell className="size-4" />
              </button>
              <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-indigo-600 p-0 text-[10px] font-bold text-white dark:bg-indigo-500">
                3
              </span>
            </div>
            <div className="relative">
              <button className="inline-flex items-center justify-center size-9 text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
                <ShoppingCart className="size-4" />
              </button>
              <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-indigo-600 p-0 text-[10px] font-bold text-white dark:bg-indigo-500">
                7
              </span>
            </div>
            <div className="relative">
              <button className="inline-flex items-center justify-center size-9 text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
                <Mail className="size-4" />
              </button>
              <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-red-600 p-0 text-[10px] font-bold text-white dark:bg-red-500">
                12
              </span>
            </div>
            <div className="relative">
              <button className="inline-flex items-center justify-center size-9 text-slate-600 bg-white border border-slate-300 rounded-xl shadow-sm hover:bg-slate-50 focus:outline-none transition-all duration-200 dark:text-gray-300 dark:bg-gray-800 dark:border-gray-600 dark:hover:bg-gray-700">
                <Star className="size-4" />
              </button>
              <span className="absolute -top-1.5 -right-1.5 flex size-4 items-center justify-center rounded-full bg-slate-100 p-0 text-[10px] font-bold text-slate-700 dark:bg-gray-700 dark:text-gray-300">
                New
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Standard CRUD Buttons</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <button type="button" className="w-full sm:w-auto inline-flex items-center justify-center cursor-pointer gap-2 px-4 py-1.5 text-sm font-semibold text-slate-700 bg-white border border-slate-200 rounded-xl shadow-sm hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-500 transition-all duration-200 dark:bg-gray-800 dark:border-gray-700 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white">
              <svg className="w-4 h-4 text-slate-400 dark:text-gray-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
              CLOSE
            </button>
            <div className="flex flex-col-reverse sm:flex-row items-center gap-2.5 w-full sm:w-auto">
              <button type="button" className="w-full sm:w-auto inline-flex items-center justify-center cursor-pointer px-4 py-1.5 text-sm font-semibold text-slate-500 hover:text-slate-800 bg-transparent hover:bg-slate-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-400 transition-all duration-200 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-700">
                CANCEL
              </button>
              <button type="button" className="w-full sm:w-auto inline-flex items-center justify-center cursor-pointer gap-2 px-4 py-1.5 text-sm font-semibold text-amber-700 bg-amber-50/60 border border-amber-200/70 rounded-xl hover:bg-amber-100/80 hover:border-amber-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all duration-200 dark:text-amber-400 dark:bg-amber-950/20 dark:border-amber-900/40 dark:hover:bg-amber-950/30">
                <svg className="w-4 h-4 text-amber-600 dark:text-amber-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                SAVE DRAFT
              </button>
              <button type="button" className="w-full sm:w-auto inline-flex items-center justify-center cursor-pointer gap-2 px-4 py-1.5 text-sm font-semibold text-indigo-700 bg-indigo-50/60 border border-indigo-200/70 rounded-xl hover:bg-indigo-100/80 hover:border-indigo-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-200 dark:text-indigo-400 dark:bg-indigo-950/20 dark:border-indigo-900/40 dark:hover:bg-indigo-950/30">
                <svg className="w-4 h-4 text-indigo-600 dark:text-indigo-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                SAVE &amp; NEW
              </button>
              <button type="submit" className="w-full sm:w-auto inline-flex items-center justify-center cursor-pointer gap-2 px-4 py-1.5 text-sm font-semibold text-white bg-indigo-600 border border-transparent rounded-xl shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 hover:shadow-indigo-100 hover:shadow-lg transition-all duration-200 dark:bg-indigo-500 dark:hover:bg-indigo-600">
                <svg className="w-4 h-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                SAVE
              </button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
