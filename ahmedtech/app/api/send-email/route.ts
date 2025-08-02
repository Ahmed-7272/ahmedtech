import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const formData = await request.json()

    // Using Web3Forms service for reliable email delivery
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        access_key: "YOUR_WEB3FORMS_ACCESS_KEY", // You'll need to get this from web3forms.com
        name: formData.name,
        email: formData.email,
        phone: formData.phone || "Not provided",
        subject: `New ${formData.projectType || "Contact"} Form Submission from ${formData.name}`,
        message: `
Project Type: ${formData.projectType || "Contact Form"}
Name: ${formData.name}
Email: ${formData.email}
Phone: ${formData.phone || "Not provided"}
Budget: ${formData.budget || "Not specified"}
Project Details: ${formData.specificField || "Not provided"}
Additional Notes: ${formData.notes || "None"}
Message: ${formData.message || "Not provided"}

Submitted at: ${new Date().toLocaleString()}
        `,
        to: "ahmednoob78@gmail.com",
      }),
    })

    if (response.ok) {
      return NextResponse.json({ success: true })
    } else {
      throw new Error("Failed to send email")
    }
  } catch (error) {
    console.error("Email sending failed:", error)
    return NextResponse.json({ success: false, error: "Failed to send email" }, { status: 500 })
  }
}
