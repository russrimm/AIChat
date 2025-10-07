import { createChatCompletion } from '@/utils/openai'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { messages, model, temperature = 0.7, maxTokens = 4000 } = body
    
    // Validate required fields
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return NextResponse.json(
        { error: 'Messages array is required and cannot be empty', success: false },
        { status: 400 }
      )
    }

    // Validate message format
    for (const message of messages) {
      if (!message.role || !message.content) {
        return NextResponse.json(
          { error: 'Each message must have role and content', success: false },
          { status: 400 }
        )
      }
      if (!['system', 'user', 'assistant'].includes(message.role)) {
        return NextResponse.json(
          { error: 'Message role must be system, user, or assistant', success: false },
          { status: 400 }
        )
      }
    }
    
    // Call AI with messages and options
    const content = await createChatCompletion(messages, {
      model: model || process.env.AZURE_DEFAULT_DEPLOYMENT || 'gpt-4o',
      temperature: Math.max(0, Math.min(2, temperature)), // Clamp between 0 and 2
      max_tokens: Math.max(1, Math.min(16000, maxTokens)), // Clamp between 1 and 16000
      context: 'chat',
      detailLevel: 'standard'
    })
    
    return NextResponse.json({
      success: true,
      content,
      model: model || process.env.AZURE_DEFAULT_DEPLOYMENT || 'gpt-4o'
    })

  } catch (error) {
    console.error('Chat API error:', error)
    
    // Extract meaningful error message
    let errorMessage = 'Internal server error'
    if (error instanceof Error) {
      errorMessage = error.message
    }
    
    return NextResponse.json(
      { 
        error: errorMessage,
        success: false 
      },
      { status: 500 }
    )
  }
}

export const dynamic = 'force-dynamic'