# Component Documentation

This document provides detailed information about the React components in the AI Chat Interface Template.

## 🏗️ **Architecture Overview**

The template follows a modular component architecture with clear separation of concerns:

```
ChatInterface (Main Container)
├── ModelSelector (Model Selection)
├── ChatMessage (Message Display)
├── ChatInput (Message Input)
└── LoadingIndicator (Loading States)
```

---

## 🧩 **Core Components**

### **ChatInterface**
`src/app/components/ChatInterface.tsx`

The main container component that orchestrates the entire chat experience.

#### **Props**
```typescript
interface ChatInterfaceProps {
  initialMessages?: Message[]
  className?: string
  onMessageSent?: (message: Message) => void
  onError?: (error: string) => void
}
```

#### **State Management**
```typescript
interface ChatState {
  messages: Message[]
  isLoading: boolean
  error: string | null
  selectedModel: string
  providerInfo: ProviderInfo | null
}
```

#### **Key Features**
- Manages conversation state
- Handles API communication
- Coordinates child components
- Error boundary and recovery
- Model switching functionality

#### **Example Usage**
```typescript
import { ChatInterface } from '@/app/components/ChatInterface'

export default function ChatPage() {
  return (
    <div className="container mx-auto">
      <ChatInterface 
        initialMessages={[]}
        onMessageSent={(message) => console.log('Sent:', message)}
        onError={(error) => console.error('Chat error:', error)}
      />
    </div>
  )
}
```

---

### **ChatMessage**
`src/app/components/ChatMessage.tsx`

Displays individual messages with role-based styling and animations.

#### **Props**
```typescript
interface ChatMessageProps {
  message: Message
  isLatest?: boolean
  showTimestamp?: boolean
  className?: string
}

interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
  model?: string
}
```

#### **Features**
- Role-based visual styling (user vs assistant)
- Smooth slide-up animations
- Timestamp formatting
- Loading state for streaming responses
- Copy message functionality
- Markdown rendering support

#### **Styling Classes**
```css
.message-user {
  @apply bg-gradient-to-r from-blue-600 to-blue-700 text-white ml-auto
}

.message-assistant {
  @apply bg-gradient-to-r from-purple-600 to-purple-700 text-white mr-auto
}

.message-system {
  @apply bg-gray-700 text-gray-300 mx-auto text-center
}
```

#### **Example Usage**
```typescript
<ChatMessage
  message={{
    id: '1',
    role: 'user',
    content: 'Hello, AI!',
    timestamp: new Date()
  }}
  isLatest={true}
  showTimestamp={true}
/>
```

---

### **ModelSelector**
`src/app/components/ModelSelector.tsx`

Dropdown component for selecting different AI models/deployments.

#### **Props**
```typescript
interface ModelSelectorProps {
  selectedModel: string
  onModelChange: (model: string) => void
  disabled?: boolean
  className?: string
}
```

#### **State**
```typescript
interface SelectorState {
  providerInfo: ProviderInfo | null
  isLoading: boolean
  isOpen: boolean
}

interface ProviderInfo {
  provider: 'azure' | 'openai'
  label: string
  availableDeployments?: Array<{
    name: string
    displayName: string
  }>
}
```

#### **Features**
- Fetches available models from API
- Smooth dropdown animations
- Keyboard navigation support
- Loading states
- Error handling for model switching

#### **Example Usage**
```typescript
<ModelSelector
  selectedModel={currentModel}
  onModelChange={(model) => setCurrentModel(model)}
  disabled={isLoading}
/>
```

---

### **ChatInput**
`src/app/components/ChatInput.tsx`

Auto-resizing input component with enhanced UX features.

#### **Props**
```typescript
interface ChatInputProps {
  onSendMessage: (content: string) => void
  disabled?: boolean
  placeholder?: string
  maxLength?: number
  className?: string
}
```

#### **Features**
- Auto-resizing textarea
- Keyboard shortcuts (Enter to send, Shift+Enter for newline)
- Send button with loading states
- Character count indicator
- Input validation
- Accessible keyboard navigation

#### **Keyboard Shortcuts**
- `Enter`: Send message
- `Shift + Enter`: New line
- `Ctrl/Cmd + Enter`: Force send
- `Escape`: Clear input

#### **Styling Features**
```css
.chat-input {
  @apply resize-none overflow-hidden min-h-[44px] max-h-[120px]
}

.send-button {
  @apply transition-all duration-200 hover:scale-105 active:scale-95
}
```

#### **Example Usage**
```typescript
<ChatInput
  onSendMessage={(content) => handleSendMessage(content)}
  disabled={isLoading}
  placeholder="Type your message..."
  maxLength={1000}
/>
```

---

## 🎨 **Styling System**

### **Design Tokens**
The template uses a consistent design system:

```css
/* Color Palette */
--bg-primary: #0f0f23      /* Main background */
--bg-secondary: #1a1a2e    /* Card backgrounds */
--bg-accent: #16213e       /* Hover states */
--text-primary: #e2e8f0    /* Main text */
--text-secondary: #94a3b8  /* Secondary text */
--border: #374151          /* Borders */

/* Gradients */
--gradient-user: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)
--gradient-assistant: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)
```

### **Animation System**
```css
/* Slide Up Animation */
@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Fade In Animation */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Loading Dots */
@keyframes bounce {
  0%, 80%, 100% { transform: scale(0); }
  40% { transform: scale(1); }
}
```

### **Responsive Breakpoints**
```css
/* Mobile First Approach */
.chat-container {
  @apply w-full px-4;
  
  @screen sm {
    @apply px-6;
  }
  
  @screen md {
    @apply px-8 max-w-4xl mx-auto;
  }
  
  @screen lg {
    @apply px-12;
  }
}
```

---

## 🔧 **Component Customization**

### **Theme Customization**
Update `src/app/globals.css` to customize colors:

```css
:root {
  /* Custom color scheme */
  --bg-primary: your-color;
  --text-primary: your-color;
  /* ... other variables */
}
```

### **Component Overrides**
Create custom variants by extending base components:

```typescript
// Custom ChatMessage variant
interface CustomChatMessageProps extends ChatMessageProps {
  variant?: 'compact' | 'detailed'
  showAvatar?: boolean
}

export function CustomChatMessage({ variant, showAvatar, ...props }: CustomChatMessageProps) {
  const baseClass = variant === 'compact' ? 'py-2' : 'py-4'
  
  return (
    <div className={`${baseClass} custom-message`}>
      {showAvatar && <Avatar />}
      <ChatMessage {...props} />
    </div>
  )
}
```

### **Adding New Components**
Follow the established patterns:

```typescript
// Template for new components
import { useState, useCallback } from 'react'

interface YourComponentProps {
  // Define props with TypeScript
}

export function YourComponent({ ...props }: YourComponentProps) {
  // Component logic
  
  return (
    <div className="your-component">
      {/* JSX content */}
    </div>
  )
}

// Export with proper typing
export type { YourComponentProps }
```

---

## 🧪 **Testing Components**

### **Unit Testing Example**
```typescript
import { render, screen, fireEvent } from '@testing-library/react'
import { ChatInput } from '@/app/components/ChatInput'

describe('ChatInput', () => {
  it('calls onSendMessage when Enter is pressed', () => {
    const mockSend = jest.fn()
    render(<ChatInput onSendMessage={mockSend} />)
    
    const input = screen.getByPlaceholderText(/type your message/i)
    fireEvent.change(input, { target: { value: 'Test message' } })
    fireEvent.keyDown(input, { key: 'Enter', code: 'Enter' })
    
    expect(mockSend).toHaveBeenCalledWith('Test message')
  })
})
```

### **Integration Testing**
```typescript
import { render, screen, waitFor } from '@testing-library/react'
import { ChatInterface } from '@/app/components/ChatInterface'

describe('ChatInterface', () => {
  it('sends message and displays response', async () => {
    render(<ChatInterface />)
    
    // Simulate user interaction
    const input = screen.getByRole('textbox')
    fireEvent.change(input, { target: { value: 'Hello' } })
    fireEvent.click(screen.getByText('Send'))
    
    // Wait for response
    await waitFor(() => {
      expect(screen.getByText(/hello/i)).toBeInTheDocument()
    })
  })
})
```

---

## ♿ **Accessibility Features**

### **Keyboard Navigation**
- All interactive elements are keyboard accessible
- Focus management for modal components
- Skip links for screen readers

### **ARIA Labels**
```typescript
// Example ARIA implementation
<button
  aria-label="Send message"
  aria-describedby="input-help"
  disabled={isLoading}
>
  Send
</button>
```

### **Screen Reader Support**
- Semantic HTML structure
- Proper heading hierarchy
- Alternative text for icons
- Live regions for dynamic content

---

## 🔄 **State Management Patterns**

### **Local State**
Components use React hooks for local state:
```typescript
const [messages, setMessages] = useState<Message[]>([])
const [isLoading, setIsLoading] = useState(false)
```

### **Lifting State Up**
Shared state is managed in parent components:
```typescript
// Parent manages shared state
function ChatPage() {
  const [currentModel, setCurrentModel] = useState('gpt-4o')
  
  return (
    <ChatInterface
      selectedModel={currentModel}
      onModelChange={setCurrentModel}
    />
  )
}
```

### **Context Pattern**
For global state, consider React Context:
```typescript
const ChatContext = createContext<ChatContextValue>()

export function ChatProvider({ children }: { children: ReactNode }) {
  // Global chat state
  return (
    <ChatContext.Provider value={contextValue}>
      {children}
    </ChatContext.Provider>
  )
}
```

---

## 📦 **Component Dependencies**

### **External Dependencies**
- React 18+ for hooks and concurrent features
- TypeScript for type safety
- Tailwind CSS for styling

### **Internal Dependencies**
- `src/utils/openai.ts` for AI integration
- `src/types/index.ts` for TypeScript definitions
- `src/app/globals.css` for styling

---

**For implementation examples, see the source code in `src/app/components/`.**