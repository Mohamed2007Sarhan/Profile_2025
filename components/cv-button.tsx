"use client"

import { useEffect, useState } from "react"

// Shows "Download CV" once /cv.pdf exists in the site's public folder.
// Until then it shows a "CV on request" email link instead of a broken download.
export function CvButton({ className = "btn s" }: { className?: string }) {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let alive = true
    fetch("/cv.pdf", { method: "HEAD" })
      .then((r) => {
        const type = r.headers.get("content-type") || ""
        if (alive && r.ok && type.includes("pdf")) setReady(true)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  if (ready) {
    return (
      <a className={className} href="/cv.pdf" download>
        Download CV
      </a>
    )
  }
  return (
    <a className={className} href="mailto:prof7mohamedsarhan@gmail.com?subject=CV%20request">
      CV on request
    </a>
  )
}
