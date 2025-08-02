import Link from "next/link"
import { Linkedin, Instagram, ExternalLink, MessageCircle } from "lucide-react"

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
      {/* Background decoration */}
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
