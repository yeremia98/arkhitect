"use client"

import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function FormLayouts() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Form Layouts</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Different form layout patterns for various use cases.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Vertical Form</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="v-name">Full Name</Label>
            <Input id="v-name" placeholder="Enter your name" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="v-email">Email</Label>
            <Input id="v-email" type="email" placeholder="email@example.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="v-message">Message</Label>
            <Textarea id="v-message" placeholder="Your message..." rows={4} />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Submit</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Horizontal Form</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-[120px_1fr] items-center gap-3">
            <Label htmlFor="h-name" className="text-right">Full Name</Label>
            <Input id="h-name" placeholder="Enter your name" />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-center gap-3">
            <Label htmlFor="h-email" className="text-right">Email</Label>
            <Input id="h-email" type="email" placeholder="email@example.com" />
          </div>
          <div className="grid grid-cols-[120px_1fr] items-start gap-3">
            <Label htmlFor="h-bio" className="text-right mt-2">Bio</Label>
            <Textarea id="h-bio" placeholder="Short bio..." rows={3} />
          </div>
        </CardContent>
        <CardFooter>
          <Button>Save Changes</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Multi-Column Form</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="m-first">First Name</Label>
              <Input id="m-first" placeholder="John" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-last">Last Name</Label>
              <Input id="m-last" placeholder="Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-email">Email</Label>
              <Input id="m-email" type="email" placeholder="john@example.com" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-phone">Phone</Label>
              <Input id="m-phone" type="tel" placeholder="+1 (555) 123-4567" />
            </div>
            <div className="space-y-2 sm:col-span-2">
              <Label htmlFor="m-address">Address</Label>
              <Input id="m-address" placeholder="123 Main St" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-city">City</Label>
              <Input id="m-city" placeholder="New York" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="m-zip">ZIP Code</Label>
              <Input id="m-zip" placeholder="10001" />
            </div>
          </div>
        </CardContent>
        <CardFooter>
          <Button>Create Account</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Inline Form</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap items-end gap-3">
            <div className="flex-1 min-w-[160px] space-y-2">
              <Label htmlFor="i-search">Search</Label>
              <Input id="i-search" placeholder="Search..." />
            </div>
            <div className="min-w-[140px] space-y-2">
              <Label htmlFor="i-category">Category</Label>
              <Select>
                <SelectTrigger id="i-category" className="w-full">
                  <SelectValue placeholder="All" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="design">Design</SelectItem>
                  <SelectItem value="dev">Development</SelectItem>
                  <SelectItem value="marketing">Marketing</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="mt-2">Submit</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
