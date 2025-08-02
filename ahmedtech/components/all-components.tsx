"use client"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useToast } from "@/hooks/use-toast"
import {
  Menu,
  Bot,
  Loader2,
  CheckCircle,
  Sparkles,
  ExternalLink,
  Linkedin,
  Instagram,
  MessageCircle,
} from "lucide-react"

// Typewriter Component
const roles = ["AI Agent Engineer", "AI Developer", "SaaS Developer", "Web Developer (Front-end + Back-end)"]

export function Typewriter() {
  const [currentRole, setCurrentRole] = useState(0)
  const [currentText, setCurrentText] = useState("")
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const timeout = setTimeout(
      () => {
        const fullText = roles[currentRole]

        if (isDeleting) {
          setCurrentText(fullText.substring(0, currentText.length - 1))
        } else {
          setCurrentText(fullText.substring(0, currentText.length + 1))
        }

        if (!isDeleting && currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 2000)
        } else if (isDeleting && currentText === "") {
          setIsDeleting(false)
          setCurrentRole((prev) => (prev + 1) % roles.length)
        }
      },
      isDeleting ? 50 : 100,
    )

    return () => clearTimeout(timeout)
  }, [currentText, isDeleting, currentRole])

  return (
    <span className="text-blue-600 font-semibold">
      {currentText}
      <span className="animate-pulse">|</span>
    </span>
  )
}

// Email utility function
export async function sendEmail(formData: {
  name: string
  email: string
  phone?: string
  message?: string
  projectType?: string
  budget?: string
  specificField?: string
  notes?: string
}) {
  try {
    if (typeof window !== "undefined" && window.location.hostname.includes("netlify")) {
      const netlifyResponse = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams({
          "form-name": "contact",
          name: formData.name,
          email: formData.email,
          phone: formData.phone || "Not provided",
          projectType: formData.projectType || "Contact Form",
          budget: formData.budget || "Not specified",
          projectDetails: formData.specificField || "Not provided",
          notes: formData.notes || "None",
          message: formData.message || "Not provided",
        }).toString(),
      })

      if (netlifyResponse.ok) {
        return { success: true, method: "netlify" }
      }
    }

    const formsubmitResponse = await fetch("https://formsubmit.co/ahmednoob78@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        projectType: formData.projectType || "Contact Form",
        budget: formData.budget || "Not specified",
        projectDetails: formData.specificField || "Not provided",
        notes: formData.notes || "None",
        message: formData.message || "Not provided",
        _subject: `New ${formData.projectType || "Contact"} Form Submission from ${formData.name}`,
        _captcha: "false",
        _template: "table",
      }),
    })

    if (formsubmitResponse.ok) {
      return { success: true, method: "formsubmit" }
    }

    const subject = encodeURIComponent(`New ${formData.projectType || "Contact"} Form Submission from ${formData.name}`)
    const body = encodeURIComponent(`
Project Type: ${formData.projectType || "Contact Form"}
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Budget: ${formData.budget || "Not specified"}
Project Details: ${formData.specificField || "Not provided"}
Additional Notes: ${formData.notes || "None"}
Message: ${formData.message || "Not provided"}

Submitted at: ${new Date().toLocaleString()}
    `)

    window.open(`mailto:ahmednoob78@gmail.com?subject=${subject}&body=${body}`)
    return { success: true, method: "mailto" }
  } catch (error) {
    console.error("Email sending failed:", error)
    return { success: false, error: "Failed to send email" }
  }
}

// Project Modal Component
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
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl"></div>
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

// Navbar Component
const navigation = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Services", href: "/services" },
  { name: "Contact", href: "/contact" },
]

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="relative">
              <Bot className="h-8 w-8 md:h-10 md:w-10 text-blue-600 group-hover:text-blue-700 transition-colors duration-300 float-animation" />
              <div className="absolute inset-0 bg-blue-600/20 rounded-full blur-md group-hover:bg-blue-700/30 transition-all duration-300"></div>
            </div>
            <span className="font-bold text-xl md:text-2xl gradient-text">Ahmed</span>
          </Link>

          <div className="hidden md:flex items-center space-x-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-blue-50 ${
                  pathname === item.href ? "text-blue-600 bg-blue-50 shadow-sm" : "text-gray-700 hover:text-blue-600"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="md:hidden flex items-center">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full sm:w-[400px] bg-white/95 backdrop-blur-md">
                <div className="flex flex-col space-y-6 mt-12">
                  <div className="flex items-center space-x-3 mb-8">
                    <Bot className="h-8 w-8 text-blue-600" />
                    <span className="font-bold text-xl gradient-text">Ahmed</span>
                  </div>
                  {navigation.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={`text-lg font-medium py-3 px-4 rounded-xl transition-all duration-300 ${
                        pathname === item.href
                          ? "text-blue-600 bg-blue-50 shadow-sm"
                          : "text-gray-700 hover:text-blue-600 hover:bg-blue-50"
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <div className="mt-8 pt-8 border-t border-gray-200">
                    <Button
                      className="w-full btn-gradient text-white"
                      onClick={() => {
                        setIsOpen(false)
                        window.open("https://wa.me/923353083656", "_blank")
                      }}
                    >
                      Get In Touch
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  )
}

// Footer Component
const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/ahmed-ur-rehman-02325b361",
    icon: Linkedin,
    color: "hover:text-blue-400",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/ahmed_nova_extention",
    icon: Instagram,
    color: "hover:text-pink-400",
  },
  {
    name: "WhatsApp",
    href: "https://wa.me/923353083656",
    icon: MessageCircle,
    color: "hover:text-green-400",
  },
  {
    name: "Fiverr",
    href: "https://www.fiverr.com/s/vv66lpW",
    icon: ExternalLink,
    color: "hover:text-green-400",
  },
  {
    name: "Upwork",
    href: "https://www.upwork.com/services/product/development-it-a-24-7-ai-voice-agent-with-twilio-vapi-relevance-ai-gpt-1943637173559449587",
    icon: ExternalLink,
    color: "hover:text-blue-400",
  },
]

export function Footer() {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white py-12 relative overflow-hidden">
      <div className="absolute inset-0 floating-particles"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-8 md:mb-0 text-center md:text-left">
            <h3 className="text-2xl font-bold mb-2 text-shimmer">Ahmed</h3>
            <p className="text-gray-300">AI Agent Engineer & Full-Stack Developer</p>
            <p className="text-sm text-gray-400 mt-2">Building the future with AI & Modern Web Tech</p>
          </div>

          <div className="flex space-x-6">
            {socialLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-400 ${link.color} transition-all duration-300 transform hover:scale-125 focus-enhanced p-2 rounded-full hover:bg-white/10`}
              >
                <link.icon className="h-6 w-6" />
                <span className="sr-only">{link.name}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 text-center">
          <p className="text-gray-400">&copy; 2024 Ahmed. All rights reserved.</p>
          <p className="text-sm text-gray-500 mt-2">Made with ❤️ using Next.js & AI</p>
        </div>
      </div>
    </footer>
  )
}
