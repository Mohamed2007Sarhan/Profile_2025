import type React from "react"
import type { Metadata } from "next"
import ClientLayout from "./ClientLayout"
import { StructuredData } from "./structured-data"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mohamed Sarhan | Software Engineer, Blockchain & Security Research",
  description:
    "Software engineer working on blockchain tooling, AI systems and security. Vulnerabilities reported and fixed in ProFTPD. Open-source projects and contact.",
  authors: [{ name: "Mohamed Sarhan" }],
  openGraph: {
    type: "website",
    title: "Mohamed Sarhan | Software Engineer, Blockchain & Security Research",
    description: "Software engineer. Vulnerabilities reported and fixed in ProFTPD. Open-source LLM, security and crypto tools.",
    siteName: "Mohamed Sarhan",
  },
  robots: { index: true, follow: true },
  icons: { icon: "/icons/icon-192x192.png", apple: "/icons/icon-192x192.png" },
}

export const viewport = { colorScheme: "dark light" }

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <meta
          httpEquiv="Content-Security-Policy"
          content="default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; img-src 'self' data: https: blob:; font-src 'self' https://fonts.gstatic.com data:; connect-src 'self' https://www.google-analytics.com https://formspree.io; frame-src 'self' https://www.youtube.com;"
        />
        <StructuredData />
      </head>
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
