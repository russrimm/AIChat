'use client'

import { ChatMessage as ChatMessageType } from '@/types'

interface ChatMessageProps {
  message: ChatMessageType
  isLoading?: boolean
}

function formatTimeAgo(date: Date): string {
  const now = new Date()
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000)
  
  if (diffInSeconds < 60) return 'just now'
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)}m ago`
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)}h ago`
  return `${Math.floor(diffInSeconds / 86400)}d ago`
}

export default function ChatMessage({ message, isLoading = false }: ChatMessageProps) {
  const { role, content, timestamp, model } = message
  const isUser = role === 'user'
  const isSystem = role === 'system'

  if (isSystem) {
    return (
      <div className="flex justify-center my-4">
        <div className="bg-chat-accent/50 text-chat-text-secondary text-sm px-4 py-2 rounded-full border border-chat-border">
          {content}
        </div>
      </div>
    )
  }

  return (
    <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6 animate-slide-up`}>
      <div className={`flex max-w-[85%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-start gap-3`}>
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold ${
          isUser 
            ? 'bg-gradient-to-br from-chat-user to-blue-600' 
            : 'bg-gradient-to-br from-chat-assistant to-purple-600'
        }`}>
          {isUser ? 'U' : 'AI'}
        </div>

        {/* Message Bubble */}
        <div className={`flex flex-col gap-1 ${isUser ? 'items-end' : 'items-start'}`}>
          <div className={`relative px-4 py-3 rounded-2xl ${
            isUser 
              ? 'bg-gradient-to-br from-chat-user to-blue-600 text-white' 
              : 'bg-chat-secondary border border-chat-border text-chat-text'
          } shadow-lg`}>
            {/* Message Content */}
            <div className="relative">
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 bg-current rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-pulse [animation-delay:0.2s]"></div>
                    <div className="w-2 h-2 bg-current rounded-full animate-pulse [animation-delay:0.4s]"></div>
                  </div>
                  <span className="text-sm opacity-70">Thinking...</span>
                </div>
              ) : (
                <div className="whitespace-pre-wrap text-sm leading-relaxed">
                  {content}
                </div>
              )}
            </div>

            {/* Speech bubble tail */}
            <div className={`absolute top-3 w-3 h-3 transform rotate-45 ${
              isUser 
                ? '-right-1 bg-gradient-to-br from-chat-user to-blue-600' 
                : '-left-1 bg-chat-secondary border-l border-b border-chat-border'
            }`}></div>
          </div>

          {/* Metadata */}
          {!isLoading && (
            <div className={`flex items-center gap-2 text-xs text-chat-text-secondary px-2 ${
              isUser ? 'flex-row-reverse' : 'flex-row'
            }`}>
              <span>
                {formatTimeAgo(timestamp)}
              </span>
              {model && !isUser && (
                <>
                  <span>•</span>
                  <span className="bg-chat-accent px-2 py-0.5 rounded text-xs">
                    {model}
                  </span>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}