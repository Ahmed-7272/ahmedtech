"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { Phone, Mail, MapPin, Loader2, Send, CheckCircle, Sparkles } from "lucide-react"
import { sendEmail } from "@/lib/email"

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { success, error } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const result = await sendEmail({
        ...formData,
        projectType: "Contact Form",
      })

      if (result.success) {
        success({
          title: "🎉 Message Sent Successfully!",
          description:
            "Thank you for reaching out! Ahmed will respond to your message within 24 hours via email or phone.",
          duration: 3000,
          icon: (
            <div className="relative">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <Sparkles className="h-3 w-3 text-yellow-500 absolute -top-1 -right-1 animate-pulse" />
            </div>
          ),
        })

        setFormData({
          name: "",
          email: "",
          message: "",
        })
      } else {
        throw new Error("Email sending failed")
      }
    } catch (err) {
      error({
        title: "❌ Message Failed to Send",
        description:
          "Unable to send your message. Please contact Ahmed directly at ahmednoob78@gmail.com or call 0335-3083656 for immediate assistance.",
        duration: 3000,
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 fade-in">
            <span className="gradient-text">Contact Me</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-600 slide-in-left max-w-3xl mx-auto">
            Feel free to reach out to me for any queries, collaborations, or projects. I'm always excited to work on
            innovative solutions!
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Get In Touch</h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  I'm always excited to work on new projects and help businesses grow with AI and modern web
                  technologies. Let's discuss how we can bring your ideas to life!
                </p>
              </div>

              <div className="space-y-6">
                <Card className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-white to-green-50 border-0 shadow-xl">
                  <CardContent className="flex items-center space-x-4 p-6">
                    <div className="p-3 bg-green-100 rounded-full">
                      <Phone className="h-6 w-6 md:h-8 md:w-8 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">WhatsApp</p>
                      <a
                        href="https://wa.me/923353083656"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-600 hover:text-green-600 transition-colors"
                      >
                        +92 335 3083656
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-white to-green-50 border-0">
                  <CardContent className="flex items-center space-x-4 p-6">
                    <div className="p-3 bg-green-100 rounded-full">
                      <Mail className="h-6 w-6 md:h-8 md:w-8 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">Email</p>
                      <a
                        href="mailto:ahmednoob78@gmail.com"
                        className="text-gray-600 hover:text-green-600 transition-colors break-all"
                      >
                        ahmednoob78@gmail.com
                      </a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-white to-purple-50 border-0">
                  <CardContent className="flex items-center space-x-4 p-6">
                    <div className="p-3 bg-purple-100 rounded-full">
                      <MapPin className="h-6 w-6 md:h-8 md:w-8 text-purple-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 text-lg">Location</p>
                      <p className="text-gray-600">Available for Remote Work</p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-6">
                <Button
                  size="lg"
                  className="btn-gradient text-white h-12 font-medium"
                  onClick={() => window.open("https://wa.me/923353083656", "_blank")}
                >
                  <Phone className="mr-2 h-5 w-5" />
                  WhatsApp Me
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="h-12 font-medium border-2 hover:bg-blue-50 bg-transparent"
                  onClick={() => (window.location.href = "mailto:ahmednoob78@gmail.com")}
                >
                  <Mail className="mr-2 h-5 w-5" />
                  Send Email
                </Button>
              </div>
            </div>

            <Card className="hover:shadow-xl transition-all duration-300 bg-white border-0 shadow-lg">
              <CardHeader className="pb-6">
                <CardTitle className="text-2xl font-bold gradient-text">Send Me a Message</CardTitle>
                <CardDescription className="text-gray-600">
                  Fill out the form below and I'll get back to you within 24 hours.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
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

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-sm font-medium">
                      Message *
                    </Label>
                    <Textarea
                      id="message"
                      required
                      rows={6}
                      className="resize-none"
                      placeholder="Tell me about your project or inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm text-blue-800 font-medium">
                      📧 Ahmed will respond to your message within 24 hours via email or phone.
                    </p>
                  </div>

                  <Button
                    type="submit"
                    className="w-full btn-gradient text-white h-12 font-medium"
                    size="lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Let's discuss how I can help you build smart AI solutions and modern websites that grow your business.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Button
              size="lg"
              variant="secondary"
              className="w-full sm:w-auto bg-white text-blue-600 hover:bg-gray-100 h-12 font-medium"
              onClick={() => window.open("https://wa.me/923353083656", "_blank")}
            >
              WhatsApp Me
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto border-2 border-white text-white hover:bg-white hover:text-blue-600 h-12 font-medium bg-transparent"
              onClick={() => (window.location.href = "mailto:ahmednoob78@gmail.com")}
            >
              Send Email
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
