import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ChatInterface } from "@/components/chat-interface"

export const metadata = {
  title: "YogiBot - Your Personal Yoga Guide",
  description: "Chat with YogiBot to get personalized yoga recommendations for your health concerns.",
}

export default function ChatPage() {
  return (
    <>
      <Navigation />
      <main className="flex-1">
        <ChatInterface />
      </main>
      <Footer />
    </>
  )
}
