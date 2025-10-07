# API Reference

This document describes the API endpoints available in the AI Chat Interface Template.

## 🔗 **Base URL**
```
Local Development: http://localhost:3000
Production: https://your-domain.com
```

---

## 📡 **API Endpoints**

### **POST /api/chat**

Send a message to the AI and receive a response.

#### **Request**
```typescript
POST /api/chat
Content-Type: application/json

{
  "messages": [
    {
      "role": "user" | "assistant" | "system",
      "content": string
    }
  ],
  "model"?: string,
  "temperature"?: number,
  "max_tokens"?: number
}
```

#### **Parameters**

| Parameter | Type | Required | Default | Description |
|-----------|------|----------|---------|-------------|
| `messages` | Array | ✅ | - | Array of chat messages |
| `model` | string | ❌ | `AZURE_DEFAULT_DEPLOYMENT` | Model/deployment to use |
| `temperature` | number | ❌ | `0.7` | Response creativity (0-1) |
| `max_tokens` | number | ❌ | `2000` | Maximum response length |

#### **Message Object**
| Field | Type | Description |
|-------|------|-------------|
| `role` | string | Message sender: "user", "assistant", or "system" |
| `content` | string | Message content |

#### **Response**
```typescript
{
  "success": boolean,
  "content"?: string,
  "error"?: string,
  "model"?: string,
  "usage"?: {
    "prompt_tokens": number,
    "completion_tokens": number,
    "total_tokens": number
  }
}
```

#### **Example Request**
```bash
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {
        "role": "user",
        "content": "Hello, how are you?"
      }
    ],
    "temperature": 0.7,
    "max_tokens": 1000
  }'
```

#### **Example Response**
```json
{
  "success": true,
  "content": "Hello! I'm doing well, thank you for asking. How can I assist you today?",
  "model": "gpt-4o",
  "usage": {
    "prompt_tokens": 15,
    "completion_tokens": 23,
    "total_tokens": 38
  }
}
```

#### **Error Response**
```json
{
  "success": false,
  "error": "Invalid request: messages array is required"
}
```

---

### **GET /api/provider-info**

Get information about the configured AI provider and available models.

#### **Request**
```
GET /api/provider-info
```

#### **Response**
```typescript
{
  "provider": "azure" | "openai",
  "label": string,
  "deployment"?: string,
  "model"?: string,
  "apiVersion"?: string,
  "availableDeployments"?: Array<{
    name: string,
    displayName: string
  }>
}
```

#### **Example Response**
```json
{
  "provider": "azure",
  "label": "Azure OpenAI",
  "deployment": "gpt-4o",
  "apiVersion": "v1",
  "availableDeployments": [
    {
      "name": "gpt-4o",
      "displayName": "GPT-4o"
    },
    {
      "name": "gpt-35-turbo",
      "displayName": "GPT-3.5 Turbo"
    }
  ]
}
```

---

## 🔧 **Client Integration**

### **React Hook Example**
```typescript
import { useState, useCallback } from 'react'

interface Message {
  role: 'user' | 'assistant' | 'system'
  content: string
}

interface ChatOptions {
  model?: string
  temperature?: number
  max_tokens?: number
}

export function useChat() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendMessage = useCallback(async (
    messages: Message[], 
    options?: ChatOptions
  ) => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages, ...options })
      })

      const data = await response.json()

      if (!data.success) {
        throw new Error(data.error || 'Request failed')
      }

      return data.content
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { sendMessage, loading, error }
}
```

### **JavaScript/Fetch Example**
```javascript
async function sendChatMessage(messages, options = {}) {
  const response = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ 
      messages,
      temperature: options.temperature || 0.7,
      max_tokens: options.maxTokens || 2000,
      model: options.model
    })
  })

  const data = await response.json()
  
  if (!data.success) {
    throw new Error(data.error)
  }
  
  return data.content
}

// Usage
const response = await sendChatMessage([
  { role: 'user', content: 'Hello!' }
], { temperature: 0.5 })
```

---

## 🚨 **Error Handling**

### **HTTP Status Codes**
| Code | Description |
|------|-------------|
| `200` | Success |
| `400` | Bad Request - Invalid parameters |
| `401` | Unauthorized - API key issues |
| `429` | Too Many Requests - Rate limit exceeded |
| `500` | Internal Server Error - Server/AI provider error |

### **Error Types**
```typescript
interface APIError {
  success: false
  error: string
  code?: string
  details?: any
}
```

### **Common Error Messages**
- `"Missing messages array"` - No messages provided
- `"Invalid message format"` - Message missing role or content
- `"Model not available"` - Requested model doesn't exist
- `"Azure OpenAI API error"` - AI provider error
- `"Request timeout"` - Request took too long

### **Error Handling Best Practices**
```typescript
try {
  const response = await sendMessage(messages)
  // Handle success
} catch (error) {
  if (error.message.includes('timeout')) {
    // Handle timeout - suggest shorter message
  } else if (error.message.includes('rate limit')) {
    // Handle rate limit - suggest waiting
  } else if (error.message.includes('API key')) {
    // Handle auth error - check configuration
  } else {
    // Handle general error
  }
}
```

---

## 🔒 **Security Considerations**

### **API Key Protection**
- API keys are never exposed to the client
- All AI requests go through your server
- Environment variables are server-side only

### **Input Validation**
- Messages are validated for required fields
- Content length limits are enforced
- Malicious input is sanitized

### **Rate Limiting**
Consider implementing rate limiting:
```typescript
// Example rate limiting check
const rateLimiter = new Map()

function checkRateLimit(clientId: string): boolean {
  const now = Date.now()
  const requests = rateLimiter.get(clientId) || []
  
  // Remove requests older than 1 minute
  const recentRequests = requests.filter(
    (time: number) => now - time < 60000
  )
  
  if (recentRequests.length >= 10) {
    return false // Rate limit exceeded
  }
  
  recentRequests.push(now)
  rateLimiter.set(clientId, recentRequests)
  return true
}
```

---

## 📊 **Usage Analytics**

### **Tracking API Usage**
```typescript
// Add to your API route
interface UsageMetrics {
  requests: number
  tokens: number
  errors: number
  responseTime: number
}

function trackUsage(metrics: Partial<UsageMetrics>) {
  // Log to your analytics service
  console.log('API Usage:', metrics)
}
```

### **Monitoring Recommendations**
- Track request volume and patterns
- Monitor response times
- Alert on error rate increases
- Track token usage for cost management

---

## 🧪 **Testing the API**

### **Using curl**
```bash
# Test basic chat
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{"messages":[{"role":"user","content":"Test message"}]}'

# Test with specific model
curl -X POST http://localhost:3000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages":[{"role":"user","content":"Hello"}],
    "model":"gpt-4o",
    "temperature":0.5
  }'
```

### **Using Postman**
1. Create new POST request to `http://localhost:3000/api/chat`
2. Set Content-Type header to `application/json`
3. Add request body with messages array
4. Send request and verify response

### **Integration Tests**
```typescript
// Example Jest test
describe('/api/chat', () => {
  it('should return AI response', async () => {
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: [{ role: 'user', content: 'Test' }]
      })
    })
    
    const data = await response.json()
    expect(data.success).toBe(true)
    expect(data.content).toBeDefined()
  })
})
```

---

## 🔗 **API Versioning**

Currently using API v1. Future versions will maintain backward compatibility when possible.

### **Version Header**
```
X-API-Version: 1
```

### **Deprecation Notice**
Breaking changes will be announced with at least 30 days notice.

---

**For more detailed implementation examples, see the [Implementation Guide](../AZURE_OPENAI_IMPLEMENTATION_GUIDE.md).**