"use client"

import { useState, useEffect, useCallback } from "react"
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const slides = [
  { id: 1, gradient: "from-blue-500 to-blue-700", label: "Welcome to Dashboard", desc: "Your all-in-one analytics platform", icon: "📊" },
  { id: 2, gradient: "from-purple-500 to-pink-600", label: "Real-time Insights", desc: "Monitor metrics as they happen", icon: "📈" },
  { id: 3, gradient: "from-green-500 to-teal-600", label: "Team Collaboration", desc: "Work together seamlessly", icon: "👥" },
  { id: 4, gradient: "from-orange-500 to-red-600", label: "Smart Automation", desc: "Automate your workflow", icon: "⚡" },
]

const testimonials = [
  { id: 1, name: "Alice Johnson", role: "CEO, TechCorp", text: "This platform has transformed how we manage our workflow. The analytics give us clarity we never had before.", rating: 5 },
  { id: 2, name: "Bob Smith", role: "Product Manager, StartupX", text: "The dashboard provides insights that drive real business decisions. Highly recommended for any growing team.", rating: 5 },
  { id: 3, name: "Carol White", role: "Design Lead, CreativeCo", text: "Beautiful UI and seamless experience. Our team productivity has more than doubled since adopting this tool.", rating: 4 },
  { id: 4, name: "David Brown", role: "CTO, DataFlow Inc.", text: "Integration was smooth and the support team is incredibly responsive. The best admin template we've used.", rating: 5 },
  { id: 5, name: "Eve Davis", role: "Lead Engineer, BuildIt", text: "The component library is comprehensive and well-documented. Every UI pattern we needed was already there.", rating: 4 },
]

const features = [
  { title: "Analytics Dashboard", desc: "Real-time metrics and KPIs", color: "bg-blue-500" },
  { title: "User Management", desc: "Roles, permissions, and teams", color: "bg-green-500" },
  { title: "Content Manager", desc: "Create and organize content", color: "bg-purple-500" },
  { title: "API Gateway", desc: "Manage integrations and endpoints", color: "bg-orange-500" },
]

export default function CarouselPage() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextSlide = useCallback(() => setCurrentSlide((prev) => (prev + 1) % slides.length), [])
  const prevSlide = useCallback(() => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length), [])
  const nextTestimonial = useCallback(() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length), [])

  useEffect(() => {
    const timer = setInterval(() => { nextSlide(); nextTestimonial() }, 5000)
    return () => clearInterval(timer)
  }, [nextSlide, nextTestimonial])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Carousel & Slider</h1>
        <p className="text-sm text-muted-foreground mt-1">Image carousel, testimonial slider, and feature showcase with auto-play and manual controls.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Hero Carousel</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-hidden rounded-xl">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentSlide * 100}%)` }}>
              {slides.map((slide) => (
                <div key={slide.id} className={`flex min-w-full flex-col items-center justify-center bg-gradient-to-br ${slide.gradient} p-12 text-center text-white sm:p-16`}>
                  <span className="text-5xl">{slide.icon}</span>
                  <h3 className="mt-4 text-2xl font-bold">{slide.label}</h3>
                  <p className="mt-2 text-white/80 max-w-md">{slide.desc}</p>
                  <div className="mt-6 flex gap-3">
                    <Button variant="secondary" size="sm">Get Started</Button>
                    <Button variant="ghost" size="sm" className="text-white hover:text-white hover:bg-white/20">Learn More</Button>
                  </div>
                </div>
              ))}
            </div>
            <button onClick={prevSlide} className="absolute top-1/2 left-3 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white transition-colors hover:bg-black/50 cursor-pointer">
              <ChevronLeft className="size-5" />
            </button>
            <button onClick={nextSlide} className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full bg-black/30 p-2 text-white transition-colors hover:bg-black/50 cursor-pointer">
              <ChevronRight className="size-5" />
            </button>
            <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
              {slides.map((_, i) => (
                <button key={i} onClick={() => setCurrentSlide(i)} className={cn("size-2 rounded-full transition-all cursor-pointer", i === currentSlide ? "w-8 bg-white" : "bg-white/50 hover:bg-white/70")} />
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Testimonial Slider</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-hidden rounded-xl border">
            <div className="flex transition-transform duration-500 ease-in-out" style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}>
              {testimonials.map((t) => (
                <div key={t.id} className="min-w-full p-8 sm:p-10">
                  <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className={cn("size-4", i < t.rating ? "fill-yellow-400 text-yellow-400" : "text-muted")} />
                    ))}
                  </div>
                  <Quote className="mt-4 size-8 text-primary/20" />
                  <p className="mt-2 text-base leading-relaxed text-foreground/80">&ldquo;{t.text}&rdquo;</p>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex size-10 items-center justify-center rounded-full bg-primary/10 text-sm font-medium text-primary">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{t.name}</p>
                      <p className="text-xs text-muted-foreground">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between border-t bg-muted/30 px-4 py-3">
              <button onClick={() => setCurrentTestimonial((p) => (p - 1 + testimonials.length) % testimonials.length)} className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                <ChevronLeft className="size-4" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setCurrentTestimonial(i)} className={cn("size-2 rounded-full transition-all cursor-pointer", i === currentTestimonial ? "w-6 bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50")} />
                ))}
              </div>
              <button onClick={() => setCurrentTestimonial((p) => (p + 1) % testimonials.length)} className="text-sm text-muted-foreground hover:text-foreground cursor-pointer">
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Feature Cards</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <div key={f.title} className="group relative overflow-hidden rounded-lg border transition-colors hover:border-primary/30">
                <div className={`${f.color} h-2`} />
                <div className="p-4">
                  <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-muted group-hover:bg-primary/10 transition-colors">
                    <span className="text-lg">{["📊", "👥", "📝", "🔗"][i]}</span>
                  </div>
                  <h4 className="font-medium">{f.title}</h4>
                  <p className="mt-1 text-xs text-muted-foreground">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
