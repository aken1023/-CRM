import type React from "react"
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { AIChatbot } from "@/components/ai-chatbot"

export default async function LocaleLayout({
  children,
  params: { locale }
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <NextIntlClientProvider messages={messages}>
      <div className="flex min-h-screen bg-gray-50">
        {/* Sidebar */}
        <Sidebar />

        {/* Main Content */}
        <div className="flex flex-1 flex-col ml-64">
          <Header />
          <main className="flex-1 overflow-x-hidden overflow-y-auto p-6">{children}</main>
        </div>
      </div>

      {/* AI Chatbot */}
      <AIChatbot />
    </NextIntlClientProvider>
  )
}