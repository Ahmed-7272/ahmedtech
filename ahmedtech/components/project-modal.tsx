"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { ExternalLink, Loader2, CheckCircle, Sparkles } from "lucide-react"
import { sendEmail } from "@/lib/email"

interface ProjectModalProps {
  title: string
  description: string
  type: "ai-agent" | "ai-software" | "ai-automation" | "business" | "ai-website" | "saas"
}

export function ProjectModal({ title, description, type }: ProjectModalProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    budget: "",
    notes: "",
    specificField: "",
  })
  const { success, error } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = await sendEmail({
        ...formData,
        projectType: title,
      })

      if (result.success) {
        // Increment total orders
        const currentOrders = Number.parseInt(localStorage.getItem("totalOrders") || "0")
        localStorage.setItem("totalOrders", (currentOrders + 1).toString())
        window.dispatchEvent(new CustomEvent("ordersUpdated"))

        success({
          title: "🎉 Project Submitted Successfully!",
          description:
            "Your project has been sent to Ahmed. You'll receive a response within 24 hours via email or phone. Delivery time: approximately 1 week.",
          duration: 3000,
          icon: (
            <div className="relative">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
            </div>
          ),
        })

        setIsOpen(false)
        setFormData({
          name: "",
          phone: "",
          email: "",
          budget: "",
          notes: "",
          specificField: "",
        })
      } else {
        throw new Error("Email sending failed")
      }
    } catch (err) {
      error({
        title: "❌ Submission Failed",
        description:
          "Unable to submit your project. Please contact Ahmed directly at ahmednoob78@gmail.com or call 0335-3083656 for immediate assistance.",
        duration: 3000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const renderSpecificFields = () => {
    switch (type) {
      case "business":
        return (
          <div className="space-y-2">
            <Label htmlFor="websiteType" className="text-sm font-medium">
              Website Type
            </Label>
            <Select onValueChange={(value) => setFormData({ ...formData, specificField: value })}>
              <SelectTrigger className="h-12">
                <SelectValue placeholder="Select website type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ecommerce">E-commerce Website</SelectItem>
                <SelectItem value="sports">Sports Website</SelectItem>
                <SelectItem value="business">Business Website</SelectItem>
                <SelectItem value="marketing">Marketing Website</SelectItem>
              </SelectContent>
            </Select>
          </div>
        )
      case "ai-website":
        return (
          <div className="space-y-2">
            <Label htmlFor="aiFeatures" className="text-sm font-medium">
              AI Features Required
            </Label>
            <Input
              id="aiFeatures"
              className="h-12"
              placeholder="e.g., Chatbot, Voice Assistant, API Integration"
              value={formData.specificField}
              onChange={(e) => setFormData({ ...formData, specificField: e.target.value })}
            />
          </div>
        )
      case "saas":
        return (
          <div className="space-y-2">
            <Label htmlFor="tools" className="text-sm font-medium">
              Preferred Tools/Technologies
            </Label>
            <Input
              id="tools"
              className="h-12"
              placeholder="e.g., React, Node.js, PostgreSQL"
              value={formData.specificField}
              onChange={(e) => setFormData({ ...formData, specificField: e.target.value })}
            />
          </div>
        )
      default:
        return (
          <div className="space-y-2">
            <Label htmlFor="projectDetails" className="text-sm font-medium">
              Project Details
            </Label>
            <Input
              id="projectDetails"
              className="h-12"
              placeholder="Specific requirements for your project"
              value={formData.specificField}
              onChange={(e) => setFormData({ ...formData, specificField: e.target.value })}
            />
          </div>
        )
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Card className="cursor-pointer hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 group border-0 bg-gradient-to-br from-white via-blue-50/30 to-indigo-50/50 backdrop-blur-sm relative overflow-hidden">
          {/* Add a subtle animated border */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>

          {/* Gradient top border */}
          <div className="h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>

          <CardHeader className="pb-4 relative z-10">
            <CardTitle className="flex items-center justify-between text-lg group-hover:text-blue-600 transition-colors font-bold">
              {title}
              <div className="p-2 rounded-full bg-blue-100 group-hover:bg-blue-200 transition-colors">
                <ExternalLink className="h-5 w-5 group-hover:rotate-12 transition-transform text-blue-600" />
              </div>
            </CardTitle>
            <CardDescription className="text-gray-600 leading-relaxed">{description}</CardDescription>
          </CardHeader>

          <CardContent className="relative z-10">
            <Button className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white h-12 font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
              <span className="flex items-center">
                Submit Project
                <div className="ml-2 w-2 h-2 bg-white rounded-full animate-pulse"></div>
              </span>
            </Button>
          </CardContent>
        </Card>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto bg-white">
        <DialogHeader className="pb-6">
          <DialogTitle className="text-2xl font-bold gradient-text">{title}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-medium">
                Name *
              </Label>
              <Input
                id="name"
                required
                className="h-12"
                placeholder="Your full name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="text-sm font-medium">
                Phone *
              </Label>
              <Input
                id="phone"
                type="tel"
                required
                className="h-12"
                placeholder="+1 (555) 123-4567"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium">
              Email *
            </Label>
            <Input
              id="email"
              type="email"
              required
              className="h-12"
              placeholder="your.email@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
          </div>

          {renderSpecificFields()}

          <div className="space-y-2">
            <Label htmlFor="budget" className="text-sm font-medium">
              Budget (USD) *
            </Label>
            <Input
              id="budget"
              placeholder={type === "saas" ? "$500+" : "$200-$400"}
              required
              className="h-12"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="notes" className="text-sm font-medium">
              Additional Notes
            </Label>
            <Textarea
              id="notes"
              placeholder="Any additional requirements or details..."
              className="min-h-[100px] resize-none"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            />
          </div>

          {type === "saas" && (
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 border border-yellow-200 rounded-xl p-4">
              <p className="text-sm text-yellow-800 font-medium">
                ⚠️ SaaS project budgets start around $500 due to complexity.
              </p>
            </div>
          )}

          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
            <p className="text-sm text-blue-800 font-medium">
              📧 Ahmed will contact you within 24 hours via email or phone to discuss project details.
            </p>
          </div>

          <Button type="submit" className="w-full btn-gradient text-white h-12 font-medium" disabled={isSubmitting}>
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Submitting Project...
              </>
            ) : (
              "Submit Project"
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
