'use client'

import { ProviderInfo } from '@/types'
import { useEffect, useState } from 'react'

interface ModelSelectorProps {
  selectedModel: string
  onModelChange: (model: string) => void
  className?: string
}

export default function ModelSelector({ selectedModel, onModelChange, className = '' }: ModelSelectorProps) {
  const [providerInfo, setProviderInfo] = useState<ProviderInfo | null>(null)
  const [isOpen, setIsOpen] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchProviderInfo()
  }, [])

  const fetchProviderInfo = async () => {
    try {
      const response = await fetch('/api/provider-info')
      const data = await response.json()
      setProviderInfo(data)
    } catch (error) {
      console.error('Failed to fetch provider info:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        <div className="w-4 h-4 bg-chat-accent rounded animate-pulse"></div>
        <div className="w-20 h-4 bg-chat-accent rounded animate-pulse"></div>
      </div>
    )
  }

  if (!providerInfo?.availableDeployments?.length) {
    return (
      <div className={`flex items-center gap-2 text-chat-text-secondary ${className}`}>
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-sm">
          {providerInfo?.label || 'AI'} • {selectedModel}
        </span>
      </div>
    )
  }

  const selectedDeployment = providerInfo.availableDeployments.find(d => d.name === selectedModel)

  return (
    <div className={`relative ${className}`}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 bg-chat-secondary border border-chat-border rounded-lg hover:bg-chat-accent transition-colors text-chat-text"
      >
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-sm font-medium">
          {selectedDeployment?.displayName || selectedModel}
        </span>
        <svg 
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-chat-secondary border border-chat-border rounded-lg shadow-xl z-50 overflow-hidden">
          <div className="py-1">
            {providerInfo.availableDeployments.map((deployment) => (
              <button
                key={deployment.name}
                onClick={() => {
                  onModelChange(deployment.name)
                  setIsOpen(false)
                }}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-chat-accent transition-colors ${
                  deployment.name === selectedModel 
                    ? 'bg-chat-accent text-chat-user' 
                    : 'text-chat-text'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-medium">{deployment.displayName}</span>
                  {deployment.name === selectedModel && (
                    <svg className="w-4 h-4 text-chat-user" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <div className="text-xs text-chat-text-secondary mt-1">
                  {deployment.name}
                </div>
              </button>
            ))}
          </div>
          
          <div className="border-t border-chat-border px-4 py-2">
            <div className="text-xs text-chat-text-secondary">
              Provider: {providerInfo.label}
              {providerInfo.apiVersion && ` • API: ${providerInfo.apiVersion}`}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}