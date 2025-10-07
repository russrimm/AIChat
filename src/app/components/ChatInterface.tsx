'use client'

import { ApiResponse, ChatMessage as ChatMessageType } from '@/types'
import { useEffect, useRef, useState } from 'react'
import ChatInput from './ChatInput'
import ChatMessage from './ChatMessage'
import ModelSelector from './ModelSelector'

export default function ChatInterface() {
  const [messages, setMessages] = useState<ChatMessageType[]>([
    {
      id: '1',
      role: 'system',
      content: 'Welcome to AI Chat! Select a model and start chatting.',
      timestamp: new Date(),
    }
  ])
  const [selectedModel, setSelectedModel] = useState<string>('o4-mini')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const chatContainerRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (content: string) => {
    if (!content.trim() || isLoading) return

    const userMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'user',
      content,
      timestamp: new Date(),
    }

    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)
    setError(null)

    // Add temporary loading message
    const loadingMessage: ChatMessageType = {
      id: `loading-${Date.now()}`,
      role: 'assistant',
      content: '',
      timestamp: new Date(),
      model: selectedModel,
    }
    setMessages(prev => [...prev, loadingMessage])

    try {
      // Prepare messages for API (exclude system messages and loading messages)
      const apiMessages = [...messages, userMessage].filter(msg => 
        msg.role !== 'system'
      ).map(msg => ({
        role: msg.role,
        content: msg.content
      }))

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: apiMessages,
          model: selectedModel,
          temperature: 0.7,
          maxTokens: 4000,
        }),
      })

      const data: ApiResponse = await response.json()

      if (!response.ok) {
        throw new Error(data.error || `HTTP error! status: ${response.status}`)
      }

      if (!data.success || !data.content) {
        throw new Error(data.error || 'No response content received')
      }

      // Replace loading message with actual response
      const assistantMessage: ChatMessageType = {
        id: Date.now().toString(),
        role: 'assistant',
        content: data.content,
        timestamp: new Date(),
        model: data.model || selectedModel,
      }

      setMessages(prev => prev.filter(msg => !msg.id.startsWith('loading-')).concat(assistantMessage))

    } catch (error) {
      console.error('Chat error:', error)
      setError(error instanceof Error ? error.message : 'An unexpected error occurred')
      
      // Remove loading message on error
      setMessages(prev => prev.filter(msg => !msg.id.startsWith('loading-')))
      
      // Add error message
      const errorMessage: ChatMessageType = {
        id: Date.now().toString(),
        role: 'assistant',
        content: `Sorry, I encountered an error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        timestamp: new Date(),
        model: selectedModel,
      }
      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleModelChange = (newModel: string) => {
    setSelectedModel(newModel)
    
    // Add system message about model change
    const modelChangeMessage: ChatMessageType = {
      id: Date.now().toString(),
      role: 'system',
      content: `Switched to ${newModel}`,
      timestamp: new Date(),
    }
    setMessages(prev => [...prev, modelChangeMessage])
  }

  const clearChat = () => {
    setMessages([
      {
        id: '1',
        role: 'system',
        content: 'Chat cleared. Start a new conversation!',
        timestamp: new Date(),
      }
    ])
    setError(null)
  }

  return (
    <div className="flex flex-col h-screen bg-chat-bg text-chat-text">
      {/* Header */}
      <header className="border-b border-chat-border bg-chat-secondary/50 backdrop-blur-sm sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold bg-gradient-to-r from-chat-user to-chat-assistant bg-clip-text text-transparent">
                AI Chat
              </h1>
              <div className="hidden sm:block w-px h-6 bg-chat-border"></div>
              <ModelSelector 
                selectedModel={selectedModel}
                onModelChange={handleModelChange}
                className="hidden sm:block"
              />
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={clearChat}
                className="px-3 py-1.5 text-sm text-chat-text-secondary hover:text-chat-text bg-chat-accent hover:bg-chat-accent/80 border border-chat-border rounded-lg transition-colors"
              >
                Clear Chat
              </button>
            </div>
          </div>
          
          {/* Mobile model selector */}
          <div className="sm:hidden mt-3">
            <ModelSelector 
              selectedModel={selectedModel}
              onModelChange={handleModelChange}
            />
          </div>
        </div>
      </header>

      {/* Messages */}
      <main 
        ref={chatContainerRef}
        className="flex-1 overflow-y-auto"
      >
        <div className="max-w-4xl mx-auto px-4 py-6">
          {messages.map((message) => (
            <ChatMessage
              key={message.id}
              message={message}
              isLoading={message.id.startsWith('loading-')}
            />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Error Display */}
      {error && (
        <div className="border-t border-red-500/20 bg-red-500/10 backdrop-blur-sm">
          <div className="max-w-4xl mx-auto px-4 py-3">
            <div className="flex items-center gap-2 text-red-400 text-sm">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
              <span>{error}</span>
              <button
                onClick={() => setError(null)}
                className="ml-auto text-red-400 hover:text-red-300"
                aria-label="Close error message"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Input */}
      <ChatInput
        onSendMessage={handleSendMessage}
        disabled={isLoading}
        placeholder={isLoading ? "AI is thinking..." : "Type your message..."}
      />
    </div>
  )
}