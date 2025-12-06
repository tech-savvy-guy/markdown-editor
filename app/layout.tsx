import "./globals.css"
import "bootstrap-icons/font/bootstrap-icons.css"

import type React from "react"
import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { Geist, Geist_Mono } from "next/font/google"
import { ThemeProvider } from "@/components/theme-provider"

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
})

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
})

export const metadata: Metadata = {
  title: "Markdown Editor | Soham Datta",
  description: "A minimal Markdown editor with real-time preview",
  openGraph: {
    title: "Markdown Editor | Soham Datta",
    description: "A minimal Markdown editor with real-time preview",
    url: "https://markdown-editor.sohamdatta.com",
    type: "website",
    images: [
      {
        url: "/markdown-editor-preview.png",
        width: 1200,
        height: 630,
        alt: "Markdown Editor preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Markdown Editor | Soham Datta",
    description: "A minimal Markdown editor with real-time preview",
    images: ["/markdown-editor-preview.png"],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <div className="flex flex-col h-screen overflow-hidden">
            <main className="flex-1 min-h-0">
              {children}
              <Analytics />
            </main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
