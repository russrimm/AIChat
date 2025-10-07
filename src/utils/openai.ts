import OpenAI from 'openai';

// Types
type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string }

interface ChatOptions {
  temperature: number
  max_tokens: number
  model: string
  context?: 'topic-generation' | 'subtopic-generation' | 'document-generation' | 'chat'
  detailLevel?: 'standard' | 'deep' | 'exhaustive'
}

// Environment variable helper (works for both Next.js and Vite)
const getEnvVar = (key: string): string | undefined => {
  // Server environment (Next.js API routes) or Node.js
  if (typeof process !== 'undefined' && process.env) {
    return process.env[key]
  }
  // Browser environment fallback (not recommended for API keys)
  return undefined
}

// Provider Detection & Client Setup
const hasAzure = !!getEnvVar('AZURE_API_KEY') && !!getEnvVar('AZURE_ENDPOINT')
const hasOpenAI = !!getEnvVar('OPENAI_API_KEY')

if (!hasAzure && !hasOpenAI) {
  throw new Error('Missing AI credentials: set either OPENAI_API_KEY or AZURE_API_KEY + AZURE_ENDPOINT')
}

// Lazy instantiate OpenAI client only if using standard OpenAI
const openai = (!hasAzure && hasOpenAI)
  ? new OpenAI({ apiKey: getEnvVar('OPENAI_API_KEY') })
  : undefined

// Unified chat completion wrapper
async function createChatCompletion(messages: ChatMessage[], opts: ChatOptions): Promise<string> {
  if (hasAzure) {
    const rawBase = getEnvVar('AZURE_ENDPOINT') as string
    const base = rawBase.replace(/\/$/, '')
    const deployment = opts.model || getEnvVar('AZURE_DEFAULT_DEPLOYMENT') || getEnvVar('AZURE_DEPLOYMENT')
    const apiVersion = getEnvVar('AZURE_API_VERSION') || 'v1'
    const explicitModel = getEnvVar('AZURE_MODEL')

    // Detect new unified v1 style: base ends with /openai/v1
    const isV1 = /\/openai\/v1$/i.test(base)

    let endpoint: string
    let body: Record<string, any> = {
      messages,
      // Azure OpenAI uses max_completion_tokens instead of max_tokens for newer models
      max_completion_tokens: opts.max_tokens,
    }

    // Flexible endpoint construction
    if (isV1) {
      // New style: baseURL + /chat/completions and MUST include model in body
      endpoint = `${base}/chat/completions`
      body.model = explicitModel || deployment
    } else if (deployment) {
      // Classic Azure style with deployment path
      endpoint = `${base}/openai/deployments/${deployment}/chat/completions?api-version=${apiVersion}`
    } else if (base.includes('chat/completions')) {
      // Raw full endpoint provided (legacy)
      endpoint = base.includes('api-version=') ? base : `${base}?api-version=${apiVersion}`
      body.model = explicitModel || deployment || 'gpt-4o'
    } else {
      // Fallback: treat as base resource with default deployment
      const fallbackDeployment = getEnvVar('AZURE_DEFAULT_DEPLOYMENT') || 'gpt-4o'
      endpoint = `${base}/openai/deployments/${fallbackDeployment}/chat/completions?api-version=${apiVersion}`
    }

    // Dynamic timeout configuration
    const deploymentName = deployment?.toLowerCase() || ''
    
    // Context-aware timeout calculation
    let baseTimeout = 90000 // 90s default
    if (opts.context === 'document-generation') {
      baseTimeout = 180000 // 3 minutes for document generation
      
      if (opts.detailLevel === 'exhaustive') {
        baseTimeout = 240000 // 4 minutes for exhaustive documents
      } else if (opts.detailLevel === 'deep') {
        baseTimeout = 210000 // 3.5 minutes for deep documents
      }
    } else if (opts.context === 'subtopic-generation') {
      baseTimeout = 120000 // 2 minutes for subtopic generation
    } else if (opts.context === 'topic-generation') {
      baseTimeout = 60000  // 1 minute for topic generation
    } else if (opts.context === 'chat') {
      baseTimeout = 45000  // 45 seconds for regular chat
    }
    
    // Use base timeout for all models (can be customized per deployment if needed)
    const timeoutMs = baseTimeout

    console.log('Azure OpenAI Request:', {
      endpoint,
      model: body.model || deployment,
      timeoutMs,
      hasApiKey: !!getEnvVar('AZURE_API_KEY'),
      apiKeyPrefix: getEnvVar('AZURE_API_KEY')?.substring(0, 10) + '...'
    })

    // Make the request
    let res: Response
    try {
      res = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'api-key': getEnvVar('AZURE_API_KEY') as string,
        },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(timeoutMs)
      })
    } catch (fetchError: any) {
      // Handle timeout errors with contextual suggestions
      if (fetchError.name === 'TimeoutError' || fetchError.message?.includes('timeout')) {
        let contextualSuggestions = ''
        if (opts.context === 'document-generation') {
          contextualSuggestions = 'Try using a simpler detail level (standard instead of exhaustive), selecting fewer topics, or breaking down the topic into more specific areas.'
        } else if (opts.context === 'subtopic-generation') {
          contextualSuggestions = 'Try selecting fewer topics at once or using simpler topic names.'
        } else {
          contextualSuggestions = 'Try using a more specific topic or breaking it down into smaller parts.'
        }
        
        throw new Error(
          `Request timeout after ${timeoutMs / 1000}s using deployment "${deployment}". ` +
          `${contextualSuggestions} ` +
          `The model might also be experiencing high load - wait a few minutes and try again.`
        )
      }
      throw fetchError
    }

    // Comprehensive error handling
    let errorPayload: any = null
    if (!res.ok) {
      try { 
        errorPayload = await res.json() 
      } catch { 
        try {
          errorPayload = await res.text()
        } catch {
          errorPayload = 'Unable to read error response'
        }
      }
      
      // Extract meaningful error message
      let errorMessage = `Request failed with status ${res.status}`
      if (errorPayload && typeof errorPayload === 'object' && errorPayload.error) {
        if (typeof errorPayload.error === 'string') {
          errorMessage = errorPayload.error
        } else if (errorPayload.error.message) {
          errorMessage = errorPayload.error.message
        }
      } else if (typeof errorPayload === 'string') {
        errorMessage = errorPayload
      }
      
      const detail = typeof errorPayload === 'string' ? errorPayload : JSON.stringify(errorPayload)
      throw new Error(`Azure OpenAI API error (${res.status}): ${errorMessage} | endpoint=${endpoint} | detail=${detail}`)
    }

    // Process response
    const data: any = await res.json()
    const choice = data?.choices?.[0]
    const content: string | undefined = choice?.message?.content?.trim()
    const finishReason = choice?.finish_reason
    
    if (!content) {
      // Check if the response was truncated due to token limits
      if (finishReason === 'length') {
        throw new Error(`Response was truncated due to token limit (${opts.max_tokens} tokens). Try using a simpler detail level, selecting fewer topics, or breaking down your request into smaller parts.`)
      }
      throw new Error(`Empty response from Azure OpenAI (finish_reason: ${finishReason}). Raw: ${JSON.stringify(data).slice(0,500)}`)
    }
    
    // Warn if response was truncated but still has some content
    if (finishReason === 'length') {
      console.warn(`⚠️ Azure OpenAI response was truncated at token limit (${opts.max_tokens}). Content may be incomplete.`)
    }
    
    return content
  }
  
  // Standard OpenAI fallback
  const completion = await openai!.chat.completions.create({
    model: opts.model,
    messages,
    temperature: opts.temperature,
    max_tokens: opts.max_tokens,
  })
  const response = completion.choices[0]?.message?.content?.trim()
  if (!response) {
    throw new Error('Empty response from OpenAI')
  }
  return response
}

// Provider label helper
function providerLabel() {
  return hasAzure ? 'Azure OpenAI' : 'OpenAI'
}

// Token management helper
function getTokenLimitForDetailLevel(level: string): number {
  switch (level) {
    case 'exhaustive': return 12000  // High complexity
    case 'deep': return 10000        // Medium complexity  
    case 'standard': return 8000     // Standard operations
    default: return 8000
  }
}

// Export functions
export { createChatCompletion, getTokenLimitForDetailLevel, providerLabel };
