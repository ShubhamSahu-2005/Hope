import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { ClerkProvider } from "@clerk/nextjs"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "v0 App",
  description: "Created with v0",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <ClerkProvider
          appearance={{
            variables: {
              colorPrimary: "#c2e6d1",
              colorBackground: "#ffffff",
              colorText: "#2d2d2d",
              colorInputBackground: "#f5f5f5",
              colorInputText: "#2d2d2d",
              colorInputBorder: "#e5e5e5",
            },
          }}
        >
          {children}
          <Analytics />
        </ClerkProvider>
      </body>
    </html>
  )
}
