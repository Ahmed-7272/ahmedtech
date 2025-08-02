"use client"

import { useState, useEffect } from "react"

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
