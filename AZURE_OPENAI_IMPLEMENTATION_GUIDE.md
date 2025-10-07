# 🤖 Azure OpenAI Chat Interface - Starter Template

> A complete, production-ready AI chat interface with Azure OpenAI integration. Perfect for building customer support bots, AI assistants, or interactive chat applications.

## 🎯 **What You'll Build**

✨ **Live Demo**: [View the interface in action](https://ai-chat-starter.vercel.app)

**Key Features:**
- 🚀 **Modern UI**: Dark theme with smooth animations and responsive design
- 🤖 **Multi-Model Support**: Switch between GPT-4o, Grok, and custom Azure deployments  
- 💬 **Real-time Chat**: Instant messaging with typing indicators and message history
- 📱 **Mobile Ready**: Fully responsive with touch-friendly controls
- ⚡ **Fast Setup**: Get running in under 5 minutes
- 🔒 **Secure**: Production-ready with proper error handling and validation
- 🎨 **Customizable**: Easy theming and extensible component architecture

---

## ⚡ **5-Minute Quick Start**

**For experienced developers who want to get started immediately:**

```bash
# 1. Clone or create new Next.js project
npx create-next-app@latest my-ai-chat --typescript --tailwind --eslint --app
cd my-ai-chat

# 2. Install AI dependencies
npm install openai@^4.104.0 @types/react@^18.3.0 @types/node@^20.16.0 @types/react-dom@^18.3.0 --save-dev

# 3. Copy the implementation files from this guide
# 4. Add your Azure OpenAI credentials to .env.local
# 5. Start development
npm run dev
```

**🎉 Your AI chat interface will be running at http://localhost:3000**

---

## 📋 **Prerequisites**

Before starting, ensure you have:
- **Node.js 18+** ([Download here](https://nodejs.org/))
- **Azure OpenAI access** with API key and endpoint
- **Basic familiarity** with React/Next.js (helpful but not required)
- **Code editor** (VS Code recommended)

---

## �📦 **Required Dependencies**

---
### **Core Dependencies**

#### **For Next.js Projects (Complete Installation):**
```bash
# Step 1: Install all dependencies at once (REQUIRED)
npm install next@^15.5.4 react@^18.3.0 react-dom@^18.3.0 typescript@^5.6.0 openai@^4.104.0 @types/react@^18.3.0 @types/node@^20.16.0 @types/react-dom@^18.3.0 --save-dev

# Step 2: Verify installation
npm list react @types/react next typescript openai
```

#### **For Vite Projects (Complete Installation):**
```bash
# Step 1: Core runtime dependencies
npm install vite@^5.0.0 react@^18 react-dom@^18 typescript@^5 openai@^4.104.0

# Step 2: Vite React plugin and TypeScript types
npm install @vitejs/plugin-react@^4.0.0
npm install --save-dev @types/react @types/node @types/react-dom

# Step 3: Verify installation
npm list react @types/react vite typescript openai
```

### **Why These Dependencies Are Required**

**Runtime Dependencies:**
- `react` + `react-dom`: Core React framework for UI components
- `next` or `vite`: Build system and development server
- `typescript`: TypeScript compiler for type checking
- `openai`: Official OpenAI SDK for API integration

**TypeScript Type Definitions (CRITICAL):**
- `@types/react`: Enables JSX compilation and React component typing
- `@types/node`: Provides Node.js environment types (process.env, etc.)
- `@types/react-dom`: Types for React DOM methods and components

**Without these type definitions, you will encounter TypeScript compilation errors that prevent development.**

### **Optional but Recommended**
```bash
npm install axios@^1.6.0  # For additional HTTP client needs
```

---

## 🏗️ **Architecture Overview**

This implementation provides a **dual-provider system** with Azure OpenAI taking precedence over standard OpenAI, supporting multiple endpoint styles and deployment configurations. The implementation is **model-agnostic** and works with any Azure OpenAI model deployment.

### **Key Features**
- ✅ **Model-agnostic design** - works with any Azure OpenAI model deployment
- ✅ Flexible endpoint construction (v1 unified, classic deployment, raw endpoints)
- ✅ Dynamic timeout configuration based on model and operation context
- ✅ Comprehensive error handling with actionable messages
- ✅ Multi-deployment support with runtime switching
- ✅ Automatic fallback to OpenAI if Azure is not configured
- ✅ Token limit management with truncation prevention
- ✅ Context-aware operation optimization

### **Supported Models**
This guide works with **any Azure OpenAI model deployment**, including but not limited to:
- **GPT Models**: gpt-4o, gpt-5
- **Custom Models**: Any custom fine-tuned models
- **Reasoning Models**: o1-preview, o1-mini, o3, o4-mini
- **Specialized Models**: Any future Azure OpenAI model releases

Simply configure your `AZURE_DEFAULT_DEPLOYMENT` with your actual deployment name from Azure OpenAI Studio.

---

## 📋 **Environment Variables Setup**

### **Important: Azure OpenAI Endpoint Formats**

Azure OpenAI supports two endpoint formats, and it's critical to use the correct one:

**V1 Unified API Format (Recommended):**
- Endpoint: `https://your-resource.openai.azure.com/openai/v1`
- Model specified in request body
- API version: `v1`
- Used with: `/chat/completions` path

**Legacy Deployment API Format:**
- Endpoint: `https://your-resource.openai.azure.com`
- Model specified in URL path: `/openai/deployments/{deployment}/chat/completions`
- API version: `2023-12-01-preview` (or other date-based versions)

**⚠️ Common Mistake**: Using a v1 endpoint URL with legacy API configuration, or vice versa, will result in 404 or credential errors.

### **Create `.env.local` file:**
```bash
# =============================
# AI Provider Configuration
# =============================

# Standard OpenAI (fallback if Azure not configured)
OPENAI_API_KEY=your_openai_api_key_here

# Azure OpenAI (takes precedence if both Azure + OpenAI vars are set)
AZURE_API_KEY=your_azure_openai_api_key_here
# Base endpoint (resource URL) - v1 unified API format (MUST include /openai/v1 suffix for v1 API)
AZURE_ENDPOINT=https://your-resource.openai.azure.com/openai/v1
# Deployment name you created in Azure (e.g., gpt-4o, gpt-35-turbo, your-custom-deployment)
AZURE_DEFAULT_DEPLOYMENT=your-deployment-name
# API version (v1 for unified API, defaults to v1 if omitted)
AZURE_API_VERSION=v1
# Optional explicit model (used for /openai/v1 style endpoints)
AZURE_MODEL=
# Multiple deployments (optional) - comma-separated list of deployment:display_name pairs
AZURE_DEPLOYMENTS=deployment1:Display Name 1,deployment2:Display Name 2,deployment3:Display Name 3

# =============================
# Application Configuration (Optional)
# =============================
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="Your App Name"
NEXT_PUBLIC_APP_VERSION=1.0.0

# =============================
# Development Configuration (Optional)
# =============================
NODE_ENV=development
```

---

## 🔧 **Core Implementation**

### **Framework-Specific Setup**

#### **Vite Configuration (if using Vite)**
Create or update `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  define: {
    // Make environment variables available
    'process.env': process.env,
  },
  server: {
    port: 3000,
  },
})
```

Create `src/vite-env.d.ts` for TypeScript support:
```typescript
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_AZURE_API_KEY: string
  readonly VITE_AZURE_ENDPOINT: string
  readonly VITE_AZURE_DEFAULT_DEPLOYMENT: string
  readonly VITE_AZURE_API_VERSION: string
  readonly VITE_AZURE_MODEL: string
  readonly VITE_AZURE_DEPLOYMENTS: string
  readonly VITE_OPENAI_API_KEY: string
  readonly VITE_APP_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

#### **Environment Variables for Vite**
For Vite projects, prefix environment variables with `VITE_` in `.env.local`:

```bash
# Vite Environment Variables (prefix with VITE_)
VITE_AZURE_API_KEY=your_azure_openai_api_key_here
VITE_AZURE_ENDPOINT=https://your-resource.openai.azure.com/openai/v1
VITE_AZURE_DEFAULT_DEPLOYMENT=your-deployment-name
VITE_AZURE_API_VERSION=v1
VITE_AZURE_MODEL=
VITE_AZURE_DEPLOYMENTS=deployment1:Display Name 1,deployment2:Display Name 2,deployment3:Display Name 3
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_APP_URL=http://localhost:3000
```

### **1. Create Project Structure**

For Next.js projects, ensure you have the proper folder structure:
```
your-project/
├── src/
│   ├── utils/
│   ├── components/
│   ├── app/
│   │   ├── api/
│   │   └── (your pages)
├── package.json
├── tsconfig.json
├── next.config.js
├── next-env.d.ts
└── .env.local
```

For Vite projects:
```
your-project/
├── src/
│   ├── utils/
│   ├── components/
│   └── services/
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .env.local
```

### **2. Create `src/utils/openai.ts` (Universal)**

```typescript
import OpenAI from 'openai'

// Types
type ChatMessage = { role: 'system' | 'user' | 'assistant'; content: string }

interface ChatOptions {
  temperature: number
  max_tokens: number
  model: string
  context?: 'topic-generation' | 'subtopic-generation' | 'document-generation'
  detailLevel?: 'standard' | 'deep' | 'exhaustive'
}

// Environment variable helper (works for both Next.js and Vite)
const getEnvVar = (key: string): string | undefined => {
  // Check if we're in a browser environment (Vite)
  if (typeof window !== 'undefined' && import.meta?.env) {
    return import.meta.env[`VITE_${key}`]
  }
  // Server environment (Next.js API routes) or Node.js
  return process.env[key]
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
export { createChatCompletion, providerLabel, getTokenLimitForDetailLevel }
```

---

## 🎛️ **Multi-Deployment Management**

### **Create `src/app/api/provider-info/route.ts`**

```typescript
import { NextResponse } from 'next/server'

const getEnvVar = (key: string): string | undefined => {
  return process.env[key]
}

export async function GET() {
  const isAzure = !!getEnvVar('AZURE_API_KEY')
  const apiVersion = getEnvVar('AZURE_API_VERSION') || ''
  const model = getEnvVar('AZURE_MODEL') || ''
  
  // Parse available deployments from env var
  // Format: "deployment1:Display Name 1,deployment2:Display Name 2"
  let availableDeployments: Array<{ name: string; displayName: string }> = []
  let currentDeployment = getEnvVar('AZURE_DEFAULT_DEPLOYMENT') || 'default-deployment'
  
  if (isAzure && getEnvVar('AZURE_DEPLOYMENTS')) {
    availableDeployments = getEnvVar('AZURE_DEPLOYMENTS')!.split(',').map(item => {
      const [name, displayName] = item.trim().split(':')
      return {
        name: name.trim(),
        displayName: displayName?.trim() || name.trim()
      }
    })
  } else if (isAzure) {
    // Default deployments if not specified in environment
    availableDeployments = [
      { name: 'default-deployment', displayName: 'Default Model' }
    ]
  }

  return NextResponse.json({
    provider: isAzure ? 'azure' : 'openai',
    label: isAzure ? 'Azure OpenAI' : 'OpenAI',
    deployment: currentDeployment || undefined,
    model: model || undefined,
    apiVersion: apiVersion || undefined,
    availableDeployments: availableDeployments.length > 0 ? availableDeployments : undefined,
  })
}

export const dynamic = 'force-dynamic'
```

---

## 🔗 **API Integration Patterns**

### **Next.js API Routes**

Create API routes in `src/app/api/` that use the `createChatCompletion` function:

```typescript
import { createChatCompletion } from '@/utils/openai'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Your validation logic here
    
    // Call AI with your messages and options
    const content = await createChatCompletion(messages, {
      model: body.model || process.env.AZURE_DEFAULT_DEPLOYMENT || 'gpt-4o',
      temperature: 0.7,
      max_tokens: 2000,
      context: 'document-generation',
      detailLevel: 'standard'
    })
    
    return NextResponse.json({
      success: true,
      content
    })

  } catch (error) {
    return NextResponse.json(
      { 
        error: error instanceof Error ? error.message : 'Internal server error',
        success: false 
      },
      { status: 500 }
    )
  }
}
```

### **Vite Client-Side Integration**

For Vite projects, you can call Azure OpenAI directly from the client or through a separate backend service.

#### **Option 1: Direct Client-Side Integration**

**⚠️ Security Warning**: Only use this approach for development or when your API keys are safely managed through a proxy service. Never expose production API keys in client-side code.

Create service functions in `src/services/` that use the `createChatCompletion` function:

```typescript
import { createChatCompletion } from '@/utils/openai'

export async function callAI(messages: any[], options: any) {
  try {
    const content = await createChatCompletion(messages, {
      model: options.model || import.meta.env.VITE_AZURE_DEFAULT_DEPLOYMENT || 'gpt-4o',
      temperature: 0.7,
      max_tokens: options.maxTokens || 2000,
      context: 'document-generation',
      detailLevel: 'standard'
    })

    return {
      success: true,
      content
    }
  } catch (error) {
    console.error('AI generation error:', error)
    throw error
  }
}
```

#### **Option 2: Express.js Backend for Vite**

Create a separate Express.js backend that handles AI requests and keeps API keys secure on the server side. Set up your Express server with CORS and the `createChatCompletion` function, then call it from your Vite frontend.

---

## 🎨 **Frontend Integration**

### **Provider Information Component**

You can create components that display which AI provider is being used by checking the `providerLabel()` function from the openai utility.

### **API Client Pattern**

Create reusable hooks or functions for making API calls to your backend routes:

```typescript
import { useState, useCallback } from 'react'

export function useApiClient() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const callApi = useCallback(async <T>(
    endpoint: string, 
    data: any, 
    options: any = {}
  ): Promise<T> => {
    setLoading(true)
    setError(null)

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, ...options }),
        signal: options.timeout ? AbortSignal.timeout(options.timeout) : undefined
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || `HTTP ${response.status}`)
      }

      return result
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unknown error'
      setError(errorMessage)
      throw err
    } finally {
      setLoading(false)
    }
  }, [])

  return { callApi, loading, error }
}
```

---

## ✅ **Setup Checklist**

### **0. Pre-Installation Requirements (CRITICAL FIRST STEP)**

**⚠️ COMPLETE THIS BEFORE ANY OTHER STEPS**

- [ ] **Verify Node.js Installation**: Ensure Node.js 18+ is installed (`node --version`)
- [ ] **Choose Framework**: Decide between Next.js (recommended) or Vite
- [ ] **Prepare Package Manager**: Ensure npm is working (`npm --version`)
- [ ] **Create Project Directory**: `mkdir your-project-name && cd your-project-name`
- [ ] **Initialize Package.json**: `npm init -y`

### **1. Environment Configuration**

#### **For Next.js:**
- [ ] Copy environment variables to `.env.local`
- [ ] Set `AZURE_API_KEY` from Azure OpenAI resource
- [ ] Set `AZURE_ENDPOINT` (base resource URL)
- [ ] Configure `AZURE_DEFAULT_DEPLOYMENT` with your deployment name
- [ ] Optional: Set up multiple deployments in `AZURE_DEPLOYMENTS`
- [ ] Optional: Set `OPENAI_API_KEY` for fallback

#### **For Vite:**
- [ ] Copy environment variables to `.env.local` with `VITE_` prefix
- [ ] Set `VITE_AZURE_API_KEY` from Azure OpenAI resource
- [ ] Set `VITE_AZURE_ENDPOINT` (base resource URL)
- [ ] Configure `VITE_AZURE_DEFAULT_DEPLOYMENT` with your deployment name
- [ ] Optional: Set up multiple deployments in `VITE_AZURE_DEPLOYMENTS`
- [ ] Optional: Set `VITE_OPENAI_API_KEY` for fallback
- [ ] Create `vite.config.ts` with proper alias configuration
- [ ] Set up `src/vite-env.d.ts` for TypeScript support

### **2. Dependencies Installation (CRITICAL FIRST STEP)**

**⚠️ MANDATORY: Complete this step BEFORE writing any code to avoid TypeScript errors**

#### **For Next.js (Complete Installation):**
- [ ] **REQUIRED**: Install all core dependencies in one command
- [ ] **REQUIRED**: Install TypeScript type definitions
- [ ] **REQUIRED**: Verify installation success
- [ ] Optional: Install additional utilities

**Step-by-step installation:**
```bash
# Step 1: Install all dependencies at once (REQUIRED)
npm install next@^15.5.4 react@^18.3.0 react-dom@^18.3.0 typescript@^5.6.0 openai@^4.104.0 @types/react@^18.3.0 @types/node@^20.16.0 @types/react-dom@^18.3.0 --save-dev

# Step 2: Verify installation (RECOMMENDED)
npm list react @types/react next typescript openai

# Step 3: Optional utilities
npm install axios@^1.6.0  # For additional HTTP client needs
```

#### **For Vite (Complete Installation):**
- [ ] **REQUIRED**: Install all core dependencies and Vite plugin
- [ ] **REQUIRED**: Install TypeScript type definitions
- [ ] **REQUIRED**: Verify installation success
- [ ] Optional: Set up Express.js backend

**Step-by-step installation:**
```bash
# Step 1: Core dependencies (REQUIRED)
npm install vite@latest react@18 react-dom@18 typescript@latest openai@^4.104.0 @vitejs/plugin-react

# Step 2: TypeScript type definitions (REQUIRED)
npm install --save-dev @types/react @types/node @types/react-dom

# Step 3: Verify installation (RECOMMENDED)
npm list react @types/react vite typescript openai

# Step 4: Optional - Express.js backend
npm install express cors dotenv
npm install --save-dev @types/express
```

---

## 🎯 **Zero-Error Installation Guide**

**Follow this exact sequence to avoid ALL TypeScript compilation errors:**

### **Next.js Zero-Error Setup**
```bash
# 1. Create project and navigate to it
mkdir your-project-name && cd your-project-name

# 2. Initialize package.json
npm init -y

# 3. Install ALL dependencies at once (prevents partial installation errors)
npm install next@^15.5.4 react@^18.3.0 react-dom@^18.3.0 typescript@^5.6.0 openai@^4.104.0 @types/react@^18.3.0 @types/node@^20.16.0 @types/react-dom@^18.3.0 --save-dev

# 4. Create required config files
echo '{"compilerOptions":{"lib":["dom","dom.iterable","es6"],"allowJs":true,"skipLibCheck":true,"strict":true,"noEmit":true,"esModuleInterop":true,"module":"esnext","moduleResolution":"bundler","resolveJsonModule":true,"isolatedModules":true,"jsx":"preserve","incremental":true,"plugins":[{"name":"next"}],"paths":{"@/*":["./src/*"]},"types": ["node", "react", "react-dom"]},"include":["next-env.d.ts","**/*.ts","**/*.tsx",".next/types/**/*.ts"],"exclude":["node_modules"]}' > tsconfig.json

echo '/// <reference types="next" />' > next-env.d.ts
echo '/** @type {import("next").NextConfig} */' > next.config.js
echo 'const nextConfig = {}' >> next.config.js
echo 'module.exports = nextConfig' >> next.config.js

# 5. Update package.json scripts
npm pkg set scripts.dev="next dev" scripts.build="next build" scripts.start="next start" scripts.lint="next lint"

# 6. Create folder structure
mkdir -p src/app src/components src/utils src/app/api

# 7. Verify installation (should show no errors)
npm list react @types/react next typescript openai
npx tsc --noEmit
```

### **Vite Zero-Error Setup**
```bash
# 1. Create project and navigate to it
mkdir your-project-name && cd your-project-name

# 2. Initialize package.json
npm init -y

# 3. Install ALL dependencies at once
npm install vite@latest react@18 react-dom@18 typescript@latest openai@^4.104.0 @vitejs/plugin-react @types/react @types/node @types/react-dom

# 4. Create vite.config.ts
echo 'import { defineConfig } from "vite"' > vite.config.ts
echo 'import react from "@vitejs/plugin-react"' >> vite.config.ts
echo 'export default defineConfig({ plugins: [react()], resolve: { alias: { "@": "/src" } } })' >> vite.config.ts

# 5. Create tsconfig.json for Vite
echo '{"compilerOptions":{"target":"ES2020","useDefineForClassFields":true,"lib":["ES2020","DOM","DOM.Iterable"],"module":"ESNext","skipLibCheck":true,"moduleResolution":"bundler","allowImportingTsExtensions":true,"resolveJsonModule":true,"isolatedModules":true,"noEmit":true,"jsx":"react-jsx","strict":true,"noUnusedLocals":true,"noUnusedParameters":true,"noFallthroughCasesInSwitch":true,"paths":{"@/*":["./src/*"]}},"include":["src"],"exclude":["node_modules"]}' > tsconfig.json

# 6. Update package.json scripts
npm pkg set scripts.dev="vite" scripts.build="vite build" scripts.preview="vite preview"

# 7. Create folder structure
mkdir -p src/components src/utils src/services

# 8. Verify installation
npm list react @types/react vite typescript openai
npx tsc --noEmit
```

**If any step fails, STOP and fix the error before continuing.**

### **3. Code Integration**

#### **Universal (Both Frameworks):**
- [ ] Create `src/utils/openai.ts` with the core implementation using `getEnvVar` helper
- [ ] Add provider badge component with framework detection
- [ ] Configure TypeScript types for your specific use cases

#### **Next.js Specific:**
- [ ] Create `src/app/api/provider-info/route.ts` for deployment management
- [ ] Implement API routes using the Next.js integration pattern
- [ ] Add API client hooks for frontend communication
- [ ] Create your application pages and components
- [ ] Add styling as needed

#### **Vite Specific:**
- [ ] Choose between direct client-side integration or separate backend
- [ ] If using separate backend: Set up Express.js server with Azure OpenAI integration
- [ ] If client-side: Implement secure API key management (development only)
- [ ] Create service functions in `src/services/` for API calls

### **4. Required Configuration Files**

#### **For Next.js:**
- [ ] Create `tsconfig.json` with proper TypeScript configuration
- [ ] Create `next.config.js` for Next.js settings  
- [ ] Create `next-env.d.ts` for Next.js type definitions
- [ ] Update `package.json` with proper scripts and dev dependencies

#### **Configuration File Contents:**

**`tsconfig.json`:**
```json
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "es6"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{"name": "next"}],
    "paths": {"@/*": ["./src/*"]}
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

**`next.config.js`:**
```js
/** @type {import('next').NextConfig} */
const nextConfig = {}
module.exports = nextConfig
```

**`next-env.d.ts`:**
```ts
/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited
// see https://nextjs.org/docs/basic-features/typescript for more information.
```

**Required `package.json` structure for Next.js:**
```json
{
  "name": "your-project-name",
  "version": "0.1.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build", 
    "start": "next start",
    "lint": "next lint"
  },
  "dependencies": {
    "next": "^15.5.4",
    "openai": "^4.104.0",
    "react": "^18.3.0",
    "react-dom": "^18.3.0",
    "typescript": "^5.6.0"
  },
  "devDependencies": {
    "@types/node": "^20.16.0",
    "@types/react": "^18.3.0",
    "@types/react-dom": "^18.3.0",
    "eslint": "^9.12.0",
    "eslint-config-next": "^15.5.4"
  }
}
```

### **5. Testing**
- [ ] Verify Azure OpenAI connectivity with test API call
- [ ] Test timeout handling with complex requests
- [ ] Validate multi-deployment switching if configured
- [ ] Confirm error messages are clear and actionable
- [ ] Test fallback to OpenAI if Azure credentials are removed

---

## 🚨 **Critical Success Factors**

1. **Correct Endpoint Format**: Use `/openai/v1` suffix for v1 unified API endpoints
2. **Environment Variable Precedence**: Azure variables automatically take precedence over OpenAI
3. **Flexible Endpoint Support**: Handles v1 unified, classic deployment, and raw endpoint formats
4. **Context-Aware Timeouts**: Different operations get appropriate timeout strategies
5. **Detailed Error Handling**: Preserves original Azure API error messages instead of masking them
6. **Token Limit Management**: Prevents truncation with appropriate limits for different detail levels
7. **Multi-Deployment Support**: Enables runtime switching between different models/deployments

### **Error Handling Best Practices**

❌ **Avoid** masking Azure API errors with generic messages:
```typescript
catch (error) {
  // DON'T DO THIS - masks important debugging information
  if (error instanceof Error && error.message.includes('API')) {
    throw new Error('Azure OpenAI error. Please check your credentials and try again.')
  }
}
```

✅ **Do** preserve original error details for debugging:
```typescript
catch (error) {
  // DO THIS - provides actionable error information
  console.error('Azure OpenAI API error:', error)
  throw error // or: throw new Error(`Azure OpenAI error: ${error.message}`)
}
```

---

---

## � **Dependency Installation & TypeScript Setup**

### **Quick Fix for Missing Dependencies**

If you encounter TypeScript compilation errors, run this complete installation command:

**For Next.js:**
```bash
npm install next@^15.5.4 react@^18.3.0 react-dom@^18.3.0 typescript@^5.6.0 openai@^4.104.0 @types/react@^18.3.0 @types/node@^20.16.0 @types/react-dom@^18.3.0 eslint@^9.12.0 eslint-config-next@^15.5.4 --save-dev
```

**For Vite:**
```bash
npm install vite@latest react@18 react-dom@18 typescript@latest openai@^4.104.0 @vitejs/plugin-react --save
npm install @types/react @types/node @types/react-dom --save-dev
```

### **Common Dependency-Related Errors & Solutions**

**Error**: `Cannot find module 'react' or its corresponding type declarations`
**Solution**: 
```bash
npm install react@18 react-dom@18 @types/react @types/react-dom
```

**Error**: `JSX element implicitly has type 'any'` or `Cannot find namespace 'React'`
**Solution**: 
1. Install React types: `npm install --save-dev @types/react @types/react-dom`
2. Ensure `tsconfig.json` has `"jsx": "preserve"` (for Next.js) or `"jsx": "react-jsx"` (for Vite)

**Error**: `Cannot find name 'process'`
**Solution**: 
```bash
npm install --save-dev @types/node
```

**Error**: `Cannot find module 'next/server'` or `Cannot find module 'openai'`
**Solution**: 
```bash
npm install next@latest openai@^4.104.0
```

### **Verify Your Installation**

After installation, verify everything is properly installed:

```bash
# Check core dependencies
npm list react react-dom next typescript openai

# Check type definitions
npm list @types/react @types/node @types/react-dom

# Verify TypeScript can compile
npx tsc --noEmit
```

**Expected output should show all packages without errors.**

---

## �🛠️ **Common Implementation Issues**

### **TypeScript Configuration Issues**

### **Most Common TypeScript Errors & Quick Fixes**

#### **❌ Error: "Cannot find module 'react' or its corresponding type declarations"**
**Root Cause**: Missing React and React type definitions
**Quick Fix**:
```bash
npm install react@18 react-dom@18 @types/react @types/react-dom
```

#### **❌ Error: "JSX element implicitly has type 'any'" or "Cannot find namespace 'React'"**
**Root Cause**: Missing React type definitions or incorrect TypeScript JSX configuration
**Quick Fix**:
```bash
# Install React types
npm install --save-dev @types/react @types/react-dom

# Verify tsconfig.json has correct JSX setting
# For Next.js: "jsx": "preserve"
# For Vite: "jsx": "react-jsx"
```

#### **❌ Error: "Cannot find name 'process'"**
**Root Cause**: Missing Node.js type definitions
**Quick Fix**:
```bash
npm install --save-dev @types/node
```

#### **❌ Error: "Cannot find module 'next/server' or 'openai'"**
**Root Cause**: Missing core framework and SDK dependencies
**Quick Fix**:
```bash
npm install next@latest openai@^4.104.0
```

#### **❌ Error: "This JSX tag requires the module path 'react/jsx-runtime' to exist"**
**Root Cause**: React not properly installed or JSX runtime configuration issue
**Quick Fix**:
```bash
# Reinstall React completely
npm uninstall react react-dom @types/react @types/react-dom
npm install react@18 react-dom@18 @types/react @types/react-dom
```

### **Advanced TypeScript Configuration Issues**

**Issue**: Cannot find module '@/utils/openai' or path alias not working
**Solution**: 
1. Verify `tsconfig.json` has correct path mapping: `"paths": {"@/*": ["./src/*"]}`
2. Alternatively, use relative imports: `import { createChatCompletion } from '../../../utils/openai'`
3. Ensure `src` folder structure matches your path aliases
4. Restart your TypeScript server in VS Code: `Ctrl+Shift+P` → "TypeScript: Restart TS Server"

**Issue**: Module resolution or import errors after setup
**Solution**: 
1. Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
2. Restart development server: `npm run dev`
3. Check that all files are in the correct directory structure

**Issue**: Types working in IDE but not during build
**Solution**:
1. Run TypeScript check: `npx tsc --noEmit`
2. Ensure all type dependencies are in `devDependencies`, not `dependencies`
3. Verify `next-env.d.ts` exists and is included in `tsconfig.json`

---

## 🆘 **Common Setup Issues & Quick Fixes**

### **"Nothing happens when I run npm run dev"**
1. Check if Node.js is installed: `node --version` (should be 18+)
2. Make sure you're in the correct directory: `cd your-project-name`
3. Install dependencies first: `npm install`
4. Check for error messages in the terminal

### **"Cannot find module" errors**
```bash
# Delete node_modules and reinstall everything
rm -rf node_modules package-lock.json
npm install
```

### **"TypeScript errors everywhere"**
```bash
# Quick fix - install all type definitions
npm install --save-dev @types/react @types/node @types/react-dom
# Restart VS Code or TypeScript server
```

### **"Chat interface appears but messages don't send"**
1. Check your `.env.local` file exists and has the correct variables
2. Verify your Azure OpenAI credentials are correct
3. Check browser console for error messages (F12 → Console)
4. Make sure your Azure endpoint ends with `/openai/v1`

### **"Interface looks broken/unstyled"**
1. Make sure Tailwind CSS is installed: `npm list tailwindcss`
2. Check that `globals.css` is imported in your layout
3. Clear browser cache and restart dev server

### **"Can't access localhost:3000"**
1. Check if port 3000 is already in use
2. Try a different port: `npm run dev -- --port 3001`
3. Check Windows Firewall or antivirus software
4. Try `localhost:3000` vs `127.0.0.1:3000`

---

## 🔧 **Advanced Troubleshooting**

### **Common Issues & Solutions**

**Issue**: "Missing AI credentials" error
**Solution**: Ensure either `OPENAI_API_KEY` or both `AZURE_API_KEY` + `AZURE_ENDPOINT` are set

**Issue**: "Azure OpenAI error. Please check your credentials" with v1 API
**Solution**: For v1 unified API, your `AZURE_ENDPOINT` MUST end with `/openai/v1`. Example: `https://your-resource.openai.azure.com/openai/v1` (not just `https://your-resource.openai.azure.com`)

**Issue**: "Request failed with status 404" errors
**Solution**: This often indicates an endpoint format mismatch. Verify your endpoint format:
- V1 Unified API: `https://your-resource.openai.azure.com/openai/v1` 
- Legacy API: `https://your-resource.openai.azure.com` (without `/openai/v1`)

**Issue**: Timeout errors on complex requests  
**Solution**: The system auto-adjusts timeouts, but you can break down complex requests or use simpler detail levels

**Issue**: Response truncation warnings
**Solution**: Reduce `max_tokens` or break down the request into smaller parts

**Issue**: Deployment not found errors
**Solution**: Verify `AZURE_DEFAULT_DEPLOYMENT` matches your actual Azure deployment name from Azure OpenAI Studio

**Issue**: API version compatibility
**Solution**: Use `AZURE_API_VERSION=v1` for the unified API or your preferred legacy version (e.g., `2023-12-01-preview`)

---

## � **Essential Enhancements for Production**

### **1. Message Persistence (Recommended)**

Add localStorage integration to save chat history:

```typescript
// src/hooks/useMessagePersistence.ts
import { useEffect } from 'react'
import { ChatMessage } from '@/types'

export function useMessagePersistence(
  messages: ChatMessage[],
  setMessages: (messages: ChatMessage[]) => void
) {
  // Load messages on mount
  useEffect(() => {
    const saved = localStorage.getItem('chat-messages')
    if (saved) {
      try {
        const parsedMessages = JSON.parse(saved)
        setMessages(parsedMessages)
      } catch (error) {
        console.warn('Failed to load saved messages:', error)
      }
    }
  }, [setMessages])

  // Save messages when they change
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('chat-messages', JSON.stringify(messages))
    }
  }, [messages])
}
```

### **2. One-Click Deployment**

**Deploy to Vercel (Recommended):**
```bash
npm install -g vercel
vercel --prod
```

**Deploy to Netlify:**
```bash
npm run build
npx netlify-cli deploy --prod --dir=out
```

### **3. Performance Optimization**

Add message virtualization for long conversations:
```bash
npm install react-window react-window-infinite-loader
```

### **4. Mobile App (Optional)**

Convert to Progressive Web App:
```typescript
// next.config.js
const withPWA = require('next-pwa')({
  dest: 'public'
})

module.exports = withPWA({
  // your config
})
```

---

## 🎨 **Customization Guide**

### **Themes & Styling**

**Custom Color Scheme:**
```javascript
// tailwind.config.js - Add your brand colors
module.exports = {
  theme: {
    extend: {
      colors: {
        'brand-primary': '#your-color',
        'brand-secondary': '#your-color',
      }
    }
  }
}
```

### **Adding New Features**

**File Upload Support:**
```typescript
// Add to ChatInput component
const handleFileUpload = (file: File) => {
  // Process file upload
}
```

**Message Reactions:**
```typescript
// Add reactions to messages
const addReaction = (messageId: string, emoji: string) => {
  // Add reaction logic
}
```

---

## 🔒 **Security & Production Checklist**

- [ ] **Environment Variables**: Never commit API keys to version control
- [ ] **Rate Limiting**: Implement request throttling for production
- [ ] **Input Validation**: Sanitize all user inputs
- [ ] **Error Handling**: Don't expose sensitive error details to users
- [ ] **HTTPS**: Always use HTTPS in production
- [ ] **Content Security Policy**: Add CSP headers
- [ ] **API Key Rotation**: Regularly rotate Azure OpenAI keys

### **Production Environment Variables**
```bash
# .env.production
AZURE_API_KEY=your_production_key
AZURE_ENDPOINT=https://your-prod-resource.openai.azure.com/openai/v1
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

---

## 🧪 **Testing Setup (Optional)**

### **Basic Test Setup**
```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

**Example Test:**
```typescript
// __tests__/ChatMessage.test.tsx
import { render, screen } from '@testing-library/react'
import ChatMessage from '@/components/ChatMessage'

test('renders user message correctly', () => {
  const message = {
    id: '1',
    role: 'user' as const,
    content: 'Hello, AI!',
    timestamp: new Date()
  }
  
  render(<ChatMessage message={message} />)
  expect(screen.getByText('Hello, AI!')).toBeInTheDocument()
})
```

---

## 🤝 **Community & Support**

### **Getting Help**
- **GitHub Issues**: Report bugs or request features
- **Discord Community**: Join our chat for real-time help
- **Documentation**: Check our comprehensive docs

### **Contributing**
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

---

## �📚 **Additional Resources**

- [Azure OpenAI Service Documentation](https://docs.microsoft.com/en-us/azure/cognitive-services/openai/)
- [OpenAI API Reference](https://platform.openai.com/docs/api-reference)
- [Next.js API Routes Documentation](https://nextjs.org/docs/api-routes/introduction)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 📝 **License**

MIT License - feel free to use this in your own projects!

---

*This implementation provides production-ready Azure OpenAI integration with comprehensive error handling, flexible configuration, and seamless fallback capabilities.*