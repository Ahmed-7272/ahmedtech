import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Bot,
  Globe,
  Zap,
  Code,
  Database,
  Smartphone,
  Building2,
  Utensils,
  Home,
  ShoppingCart,
  Scissors,
  Car,
  Scale,
  Target,
  CheckCircle,
  DollarSign,
  Users,
  Cpu,
} from "lucide-react"

const skills = [
  { name: "HTML, CSS, JavaScript", icon: Code, category: "Frontend" },
  { name: "Python", icon: Database, category: "Backend" },
  { name: "GoHighLevel CRM", icon: Building2, category: "CRM" },
  { name: "Zapier, n8n, Make", icon: Zap, category: "Automation" },
  { name: "Vapi, Relevance AI", icon: Bot, category: "AI Tools" },
  { name: "WhatsApp & Email Automation", icon: Smartphone, category: "Communication" },
  { name: "ChatGPT API Integration", icon: Cpu, category: "AI" },
]

const industries = [
  { name: "Clinics & Hospitals", icon: Building2 },
  { name: "Restaurants", icon: Utensils },
  { name: "Real Estate", icon: Home },
  { name: "E-Commerce", icon: ShoppingCart },
  { name: "Salons", icon: Scissors },
  { name: "Taxi Companies", icon: Car },
  { name: "Lawyers", icon: Scale },
  { name: "Coaches & Freelancers", icon: Target },
]

const achievements = [
  { icon: CheckCircle, text: "15+ Projects Completed" },
  { icon: DollarSign, text: "$1,000 – $2,000 Earned" },
  { icon: Users, text: "Local & International Clients" },
  { icon: Bot, text: "3+ AI Systems Deployed" },
]

const services = [
  {
    title: "AI Agents (Chat + Voice)",
    description: "Auto appointment booking 📅, FAQs ❓, lead generation, customer support 💬",
    icon: Bot,
    price: "$200 – $400",
  },
  {
    title: "Websites",
    description: "Beautiful, mobile-friendly, fast-loading websites for any business 🖥",
    icon: Globe,
    price: "$200 – $400",
  },
  {
    title: "Automation",
    description: "Connect WhatsApp, email, forms, CRMs (like GoHighLevel) for hands-free workflows ⚙",
    icon: Zap,
    price: "Custom",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 fade-in">About Me</h1>
          <p className="text-xl text-gray-600 slide-in-left">
            I help businesses grow smarter using AI agents 🤖, automation 🔁, and modern websites 🌐.
          </p>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">What I Offer</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow duration-300 transform hover:scale-105 bg-white"
              >
                <CardHeader>
                  <service.icon className="h-12 w-12 text-blue-600 mb-4" />
                  <CardTitle>{service.title}</CardTitle>
                  <CardDescription>{service.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Badge variant="secondary" className="text-lg px-3 py-1">
                    {service.price}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Skills & Technologies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skill, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow duration-300 bg-white">
                <CardContent className="flex items-center space-x-4 p-6">
                  <skill.icon className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-semibold">{skill.name}</p>
                    <Badge variant="outline" className="text-xs">
                      {skill.category}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Who Needs My Services?</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {industries.map((industry, index) => (
              <Card
                key={index}
                className="text-center hover:shadow-md transition-shadow duration-300 transform hover:scale-105 bg-white"
              >
                <CardContent className="p-6">
                  <industry.icon className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <p className="font-medium text-sm">{industry.name}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow duration-300 bg-white">
                <CardContent className="flex items-center space-x-4 p-6">
                  <achievement.icon className="h-8 w-8 text-green-600" />
                  <p className="font-semibold text-lg">{achievement.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <blockquote className="text-2xl md:text-3xl font-bold text-gray-900 italic">
            "I don't just build websites — I build smart digital systems that save time and grow businesses."
          </blockquote>
          <p className="text-lg text-gray-600 mt-4">- Ahmed</p>
        </div>
      </section>
    </div>
  )
}
