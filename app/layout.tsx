import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import {NextIntlClientProvider} from 'next-intl'
import {getMessages, getLocale} from 'next-intl/server'
import { AIChatbot } from "@/components/ai-chatbot"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "CRM 客戶關係管理系統",
  description: "專業的客戶關係管理系統",
    generator: 'v0.dev'
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await getLocale()
  const messages = await getMessages()
  return (
    <html lang={locale}>
      <body className={inter.className}>
        <NextIntlClientProvider messages={messages} locale={locale} timeZone="Asia/Taipei">
          <div className="flex min-h-screen bg-gray-50">
            {/* Sidebar */}
            <Sidebar />

            {/* Main Content */}
            <div className="flex flex-1 flex-col ml-64">
              <Header />
              <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">{children}</main>
            </div>
          </div>
        </NextIntlClientProvider>

        {/* AI Chatbot */}
        <AIChatbot />
      </body>
    </html>
  )
}
