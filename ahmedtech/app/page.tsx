"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Typewriter } from "@/components/typewriter"
import { ArrowRight, ExternalLink, TrendingUp, Briefcase, Sparkles, Zap } from "lucide-react"

const projects = [
  {
    name: "Cognivox AI (Netlify)",
    url: "https://cognivoxai.netlify.app",
    description: "Advanced AI voice assistant platform",
    gradient: "from-purple-500 to-pink-500",
  },
  {
    name: "Cognivox AI (Vercel)",
    url: "https://cognivoxai.vercel.app",
    description: "AI-powered conversation platform",
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    name: "Jarvis AI",
    url: "https://jarvis-ahmed.netlify.app",
    description: "Personal AI assistant application",
    gradient: "from-green-500 to-teal-500",
  },
  {
    name: "AI Health Checker",
    url: "https://ai-health-checker.netlify.app",
    description: "AI-powered health monitoring tool",
    gradient: "from-orange-500 to-red-500",
  },
]

export default function HomePage() {
  const [totalOrders, setTotalOrders] = useState(0)
  const [totalProjects] = useState(15)

  useEffect(() => {
    const orders = localStorage.getItem("totalOrders")
    setTotalOrders(Number.parseInt(orders || "0"))

    const handleOrdersUpdate = () => {
      const updatedOrders = localStorage.getItem("totalOrders")
      setTotalOrders(Number.parseInt(updatedOrders || "0"))
    }

    window.addEventListener("ordersUpdated", handleOrdersUpdate)
    return () => window.removeEventListener("ordersUpdated", handleOrdersUpdate)
  }, [])

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-24 md:pt-32 pb-16 md:pb-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-orange-400/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center relative z-10">
          <div className="fade-in">
            <div className="inline-flex items-center px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-blue-200 mb-8">
              <Sparkles className="h-4 w-4 text-blue-600 mr-2" />
              <span className="text-sm font-medium text-blue-600">Available for new projects</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Welcome to My
              <span className="block gradient-text">Portfolio</span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-600 mb-4 max-w-3xl mx-auto">I am a Tech Enthusiast 👨‍💻</p>

            <div className="text-2xl md:text-3xl lg:text-4xl mb-12 h-16 flex items-center justify-center">
              <Typewriter />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto">
              <Button
                size="lg"
                className="w-full sm:w-auto bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white text-lg px-8 py-4 h-14 font-medium shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 btn-enhanced"
                onClick={() => window.open("https://wa.me/923353083656", "_blank")}
              >
                <Zap className="mr-2 h-5 w-5" />
                WhatsApp Me Now
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Link href="/projects" className="w-full sm:w-auto">
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full text-lg px-8 py-4 h-14 font-medium border-2 hover:bg-blue-50 bg-transparent focus-enhanced"
                >
                  View Projects
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center slide-in-left">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-8">About Me</h2>
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-4xl mx-auto">
            I'm Ahmed, an AI agent engineer and full-stack developer. I specialize in building smart solutions – from AI
            voice agents to SaaS platforms and responsive websites. I help businesses grow smarter using cutting-edge
            technology and automation.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-gray-50 to-blue-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <Card className="text-center transform hover:scale-105 transition-all duration-300 bg-gradient-to-br from-white to-blue-50 border-0 shadow-xl">
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 p-4 bg-blue-100 rounded-full w-fit">
                  <Briefcase className="h-8 w-8 md:h-12 md:w-12 text-blue-600" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{totalProjects}</CardTitle>
                <CardDescription className="text-lg md:text-xl font-medium">Total Projects Completed</CardDescription>
              </CardHeader>
            </Card>

            <Card className="text-center transform hover:scale-105 transition-all duration-300 bg-gradient-to-br from-white to-green-50 border-0 shadow-xl pulse-glow">
              <CardHeader className="pb-4">
                <div className="mx-auto mb-4 p-4 bg-green-100 rounded-full w-fit">
                  <TrendingUp className="h-8 w-8 md:h-12 md:w-12 text-green-600" />
                </div>
                <CardTitle className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{totalOrders}</CardTitle>
                <CardDescription className="text-lg md:text-xl font-medium">Total Orders</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12 md:mb-16 slide-in-right">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Featured Projects</h2>
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Discover my latest AI-powered applications and innovative solutions
            </p>
            <Link href="/projects">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-4 h-14 font-medium border-2 hover:bg-blue-50 bg-transparent"
              >
                View All Projects
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6 md:gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 group border-0 bg-white overflow-hidden"
              >
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                <CardHeader className="pb-4">
                  <CardTitle className="flex items-center justify-between text-lg group-hover:text-blue-600 transition-colors">
                    <span className="line-clamp-2">{project.name}</span>
                    <ExternalLink className="h-5 w-5 group-hover:rotate-12 transition-transform flex-shrink-0 ml-2" />
                  </CardTitle>
                  <CardDescription className="text-gray-600 line-clamp-2">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href={project.url} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full btn-gradient text-white h-12 font-medium">View Project</Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-8 flex justify-center">
            <Card className="border-dashed border-2 border-gray-300 max-w-sm w-full hover:border-blue-300 transition-colors">
              <CardContent className="flex items-center justify-center h-48">
                <div className="text-center text-gray-500">
                  <Sparkles className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-lg font-medium mb-2">More Projects Coming Soon!</p>
                  <p className="text-sm">Stay tuned for exciting new developments</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-600 to-purple-700 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-lg md:text-xl mb-8 opacity-90 max-w-3xl mx-auto">
            Let's work together to bring your ideas to life with cutting-edge AI and web technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
            <Link href="/services" className="w-full sm:w-auto">
              <Button
                size="lg"
                variant="secondary"
                className="w-full text-lg px-8 py-4 h-14 font-medium bg-white text-blue-600 hover:bg-gray-100 btn-enhanced"
              >
                View Services
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto text-lg px-8 py-4 h-14 font-medium border-2 border-white text-white hover:bg-white hover:text-blue-600 bg-transparent focus-enhanced"
              onClick={() => window.open("https://wa.me/923353083656", "_blank")}
            >
              WhatsApp Me
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
