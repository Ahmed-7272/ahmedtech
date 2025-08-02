import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"

const projects = [
  {
    name: "Cognivox AI (Netlify)",
    url: "https://cognivoxai.netlify.app",
    description: "Advanced AI voice assistant platform with natural language processing capabilities.",
    tech: ["AI", "Voice Recognition", "NLP", "React"],
  },
  {
    name: "Cognivox AI (Vercel)",
    url: "https://cognivoxai.vercel.app",
    description: "AI-powered conversation platform with real-time chat and voice interactions.",
    tech: ["AI", "Real-time Chat", "Voice AI", "Next.js"],
  },
  {
    name: "Jarvis AI",
    url: "https://jarvis-ahmed.netlify.app",
    description: "Personal AI assistant application with task automation and smart responses.",
    tech: ["AI Assistant", "Automation", "JavaScript", "API Integration"],
  },
  {
    name: "AI Health Checker",
    url: "https://ai-health-checker.netlify.app",
    description: "AI-powered health monitoring tool for symptom analysis and health recommendations.",
    tech: ["Healthcare AI", "Machine Learning", "Health Analytics", "React"],
  },
]

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 fade-in">My Projects</h1>
          <p className="text-xl text-gray-600 slide-in-left">
            Explore my portfolio of AI-powered applications and innovative solutions.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300 transform hover:scale-105">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    {project.name}
                    <ExternalLink className="h-5 w-5" />
                  </CardTitle>
                  <CardDescription className="text-base">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <span key={techIndex} className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <Link href={project.url} target="_blank" rel="noopener noreferrer">
                    <Button className="w-full">
                      View Live Project
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="border-dashed border-2 border-gray-300 max-w-md mx-auto">
              <CardContent className="flex items-center justify-center h-40">
                <div className="text-center text-gray-500">
                  <p className="text-lg font-medium mb-2">More Projects Coming Soon!</p>
                  <p className="text-sm">Stay tuned for exciting new developments</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Ready to Start Your Project?</h2>
          <p className="text-lg text-gray-600 mb-8">
            Let's work together to bring your ideas to life with cutting-edge AI and web technologies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services">
              <Button size="lg" className="w-full sm:w-auto">
                View Services
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                Get In Touch
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
