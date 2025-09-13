import type React from "react"
import type { Metadata } from "next"
import { Poppins } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { AuthProvider } from "@/contexts/auth-context"
import { Header } from "@/components/header"
import { Analytics } from '@vercel/analytics/next';


const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-raleway",
  weight: ["500", "600", "700", "800", "900"],
})

export const metadata: Metadata = {
  title: "beey xclusive shoes - Premium Footwear Collection",
  description: "Discover our exclusive collection of premium footwear designed for style, comfort, and durability.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${poppins.variable} antialiased`}>
      <body>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange>
          <AuthProvider>
            <Header />
            {children} <Analytics />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
