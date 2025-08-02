"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Copy, CheckCircle } from "lucide-react"
import { useToast } from "@/hooks/use-toast"

export function EmailSetupGuide() {
  const [copiedText, setCopiedText] = useState("")
  const { toast } = useToast()

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(label)
    toast({
      title: "Copied to clipboard!",
      description: `${label} has been copied to your clipboard.`,
    })
    setTimeout(() => setCopiedText(""), 2000)
  }

  const emailServices = [
    {
      name: "Formspree",
      description: "Easiest setup - Just sign up and get your form endpoint",
      difficulty: "Easy",
      color: "green",
      steps: [
        "Go to formspree.io and sign up",
        "Create a new form",
        "Copy your form endpoint URL",
        "Replace 'YOUR_FORM_ID' in the code with your form ID",
      ],
      url: "https://formspree.io",
    },
    {
      name: "EmailJS",
      description: "Client-side email sending with templates",
      difficulty: "Medium",
      color: "blue",
      steps: [
        "Sign up at emailjs.com",
        "Create an email service (Gmail)",
        "Create an email template",
        "Get your User ID and Template ID",
        "Replace the IDs in the code",
      ],
      url: "https://emailjs.com",
    },
    {
      name: "Web3Forms",
      description: "Simple form backend with email notifications",
      difficulty: "Easy",
      color: "purple",
      steps: [
        "Go to web3forms.com",
        "Get your free access key",
        "Replace 'YOUR_WEB3FORMS_ACCESS_KEY' in the API route",
        "Deploy and test",
      ],
      url: "https://web3forms.com",
    },
  ]

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4">📧 Email Setup Guide</h2>
        <p className="text-gray-600">Choose one of these services to enable real email sending</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {emailServices.map((service, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-xl">{service.name}</CardTitle>
                <Badge variant={service.color === "green" ? "default" : "secondary"}>{service.difficulty}</Badge>
              </div>
              <CardDescription>{service.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <h4 className="font-semibold">Setup Steps:</h4>
                <ol className="text-sm space-y-1">
                  {service.steps.map((step, stepIndex) => (
                    <li key={stepIndex} className="flex items-start">
                      <span className="mr-2 text-blue-600">{stepIndex + 1}.</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
              <Button className="w-full" onClick={() => window.open(service.url, "_blank")}>
                <ExternalLink className="mr-2 h-4 w-4" />
                Get Started
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-yellow-50 border-yellow-200">
        <CardHeader>
          <CardTitle className="text-xl text-yellow-800">⚡ Quick Setup Recommendation</CardTitle>
        </CardHeader>
        <CardContent className="text-yellow-700">
          <p className="mb-4">
            For the fastest setup, I recommend <strong>Formspree</strong>:
          </p>
          <ol className="space-y-2 mb-4">
            <li>
              1. Go to{" "}
              <a href="https://formspree.io" target="_blank" className="underline" rel="noreferrer">
                formspree.io
              </a>
            </li>
            <li>2. Sign up with your email</li>
            <li>3. Create a new form</li>
            <li>4. Copy the form endpoint (looks like: f/xzbqwvpd)</li>
            <li>5. Replace 'YOUR_FORM_ID' in the code with your endpoint</li>
          </ol>
          <div className="bg-white p-3 rounded border border-yellow-300">
            <p className="text-sm font-mono">https://formspree.io/f/YOUR_FORM_ID</p>
            <Button
              size="sm"
              variant="outline"
              className="mt-2 bg-transparent"
              onClick={() => copyToClipboard("https://formspree.io/f/YOUR_FORM_ID", "Formspree URL")}
            >
              {copiedText === "Formspree URL" ? (
                <CheckCircle className="mr-2 h-4 w-4" />
              ) : (
                <Copy className="mr-2 h-4 w-4" />
              )}
              Copy URL Template
            </Button>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-xl text-blue-800">🔧 Current Status</CardTitle>
        </CardHeader>
        <CardContent className="text-blue-700">
          <p>
            Your forms are currently working and showing success messages, but emails aren't being sent yet. Set up one
            of the services above to enable real email delivery to ahmednoob78@gmail.com.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
