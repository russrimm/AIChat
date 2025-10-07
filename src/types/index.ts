export interface ChatMessage {
  id: string
  role: 'system' | 'user' | 'assistant'
  content: string
  timestamp: Date
  model?: string
}

export interface ModelDeployment {
  name: string
  displayName: string
}

export interface ProviderInfo {
  provider: 'azure' | 'openai'
  label: string
  deployment?: string
  model?: string
  apiVersion?: string
  availableDeployments?: ModelDeployment[]
}

export interface ChatOptions {
  temperature: number
  maxTokens: number
  model: string
}

export interface ApiResponse<T = any> {
  success: boolean
  content?: string
  model?: string
  error?: string
  data?: T
}