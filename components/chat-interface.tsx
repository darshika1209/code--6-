"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Send, MessageCircle } from 'lucide-react'

interface Message {
  id: string
  content: string
  sender: "user" | "yogibot"
  timestamp: Date
}

const YOGIBOT_SYSTEM_PROMPT = `You are YogiBot, a friendly and knowledgeable yoga wellness assistant. Your role is to help users find yoga-based solutions for their health concerns.

When a user describes their issue:
1. Acknowledge their concern with empathy
2. Recommend 2-3 specific yoga poses (asanas) or breathing techniques (pranayama) that can help
3. Briefly explain how each pose/technique helps their specific condition
4. Provide a simple, actionable step-by-step instruction for at least one pose
5. Mention any natural wellness tips or lifestyle changes that complement the yoga practice
6. Include references to yoga traditions (Ayurveda, classical yoga texts) when relevant

Keep responses warm, encouraging, and concise. Use simple language. Always remind users to consult healthcare professionals for serious conditions.

Example topics you help with: back pain, stress, anxiety, insomnia, digestion, flexibility, focus, confidence, energy levels, etc.`

export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      content:
        "Namaste! I'm YogiBot, your personal yoga guide. Tell me about any physical or mental health concerns you're experiencing, and I'll recommend personalized yoga poses and natural wellness tips to help you heal.",
      sender: "yogibot",
      timestamp: new Date(),
    },
  ])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: "user",
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Call the API route to get YogiBot response
      const response = await fetch("/api/yogibot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userMessage: input,
          conversationHistory: messages.map((m) => ({
            role: m.sender === "user" ? "user" : "assistant",
            content: m.content,
          })),
        }),
      })

      if (!response.ok) throw new Error("Failed to get response")

      const data = await response.json()

      // Add YogiBot response
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: data.response,
        sender: "yogibot",
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, botMessage])
    } catch (error) {
      console.error("Error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        content: "I apologize, but I encountered an issue. Please try again or rephrase your concern.",
        sender: "yogibot",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary/10 to-accent/10 border-b border-border p-4 md:p-6">
        <div className="max-w-4xl mx-auto flex items-center gap-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-primary-foreground">
            <MessageCircle size={20} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">YogiBot</h1>
            <p className="text-sm text-muted-foreground">Your Personal Yoga Guide</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 md:p-6 max-w-4xl mx-auto w-full">
        <div className="space-y-4">
          {messages.map((message) => (
            <div key={message.id} className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-lg ${
                  message.sender === "user"
                    ? "bg-primary text-primary-foreground rounded-br-none"
                    : "bg-secondary text-secondary-foreground rounded-bl-none"
                }`}
              >
                <p className="text-sm md:text-base leading-relaxed whitespace-pre-wrap">{message.content}</p>
                <span className="text-xs opacity-70 mt-2 block">
                  {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </span>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-secondary text-secondary-foreground px-4 py-3 rounded-lg rounded-bl-none">
                <div className="flex space-x-2">
                  <div className="w-2 h-2 bg-secondary-foreground rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-secondary-foreground rounded-full animate-bounce delay-100"></div>
                  <div className="w-2 h-2 bg-secondary-foreground rounded-full animate-bounce delay-200"></div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-border bg-background p-4 md:p-6">
        <div className="max-w-4xl mx-auto">
          <form onSubmit={handleSendMessage} className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Tell me about your health concern (e.g., 'I have back pain' or 'I feel stressed')..."
              className="flex-1 px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
              disabled={isLoading}
            />
            <Button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Send size={18} />
            </Button>
          </form>
          <p className="text-xs text-muted-foreground mt-3">
            For serious health conditions, please consult a healthcare professional.
          </p>
        </div>
      </div>
    </div>
  )
}
