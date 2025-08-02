"use client"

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
    // Method 1: Using Netlify Forms (if deployed on Netlify)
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

    // Method 2: Using Formsubmit.co (No signup required)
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

    // Method 3: Fallback - Open email client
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

    // Open user's email client as fallback
    window.open(`mailto:ahmednoob78@gmail.com?subject=${subject}&body=${body}`)

    return { success: true, method: "mailto" }
  } catch (error) {
    console.error("Email sending failed:", error)
    return { success: false, error: "Failed to send email" }
  }
}
