# 🤖 AI Chat Interface - Starter Template

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Fyour-username%2Fai-chat-starter)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/your-username/ai-chat-starter)

> A modern, production-ready AI chat interface built with Next.js, TypeScript, and Azure OpenAI. Perfect starting point for AI chat applications, customer support bots, or interactive assistants.

## ✨ Features

- 🚀 **Modern Stack**: Next.js 15, React 18, TypeScript, Tailwind CSS
- 🤖 **Multi-Model Support**: Switch between GPT-4o, Grok, and custom Azure deployments
- 💬 **Real-time Chat**: Instant messaging with typing indicators
- 📱 **Fully Responsive**: Works perfectly on desktop, tablet, and mobile
- 🎨 **Beautiful UI**: Dark theme with smooth animations
- ⚡ **Fast**: Optimized for performance with lazy loading
- 🔒 **Secure**: Production-ready error handling and validation
- 🌐 **Deploy Ready**: One-click deployment to Vercel/Netlify

## 🎯 Quick Start

1. **Clone or download this template**
2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Add your Azure OpenAI credentials:**
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your Azure OpenAI details
   ```
4. **Start development:**
   ```bash
   npm run dev
   ```
5. **Open** http://localhost:3000

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with your Azure OpenAI configuration:

```bash
# Azure OpenAI Configuration
AZURE_API_KEY=your_azure_openai_api_key
AZURE_ENDPOINT=https://your-resource.openai.azure.com/openai/v1
AZURE_DEFAULT_DEPLOYMENT=gpt-4o
AZURE_DEPLOYMENTS=gpt-4o:GPT-4o,gpt-35-turbo:GPT-3.5 Turbo

# Optional: OpenAI fallback
OPENAI_API_KEY=your_openai_api_key

# App Configuration
NEXT_PUBLIC_APP_NAME="AI Chat"
```

### Customizing Models

Edit the `AZURE_DEPLOYMENTS` variable to match your Azure OpenAI deployments:
```
deployment-name-1:Display Name 1,deployment-name-2:Display Name 2
```

## 🎨 Customization

### Theming

The interface uses Tailwind CSS for styling. Customize colors in `tailwind.config.js`:

```javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        'chat-bg': '#your-background-color',
        'chat-user': '#your-user-message-color',
        'chat-assistant': '#your-assistant-message-color',
      }
    }
  }
}
```

### Adding Features

- **Message Persistence**: Uncomment the localStorage hooks in `ChatInterface.tsx`
- **File Upload**: Add file input to `ChatInput.tsx`
- **Custom Message Types**: Extend the `ChatMessage` type in `types/index.ts`

## 📚 Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── chat/         # Chat completion endpoint
│   │   └── provider-info/ # Model information endpoint
│   ├── components/        # React components
│   │   ├── ChatMessage.tsx
│   │   ├── ChatInput.tsx
│   │   ├── ModelSelector.tsx
│   │   └── ChatInterface.tsx
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Main chat page
├── types/
│   └── index.ts          # TypeScript type definitions
└── utils/
    └── openai.ts         # Azure OpenAI integration
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm run build
npx netlify-cli deploy --prod --dir=out
```

### Docker
```bash
docker build -t ai-chat .
docker run -p 3000:3000 ai-chat
```

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript checks

### Adding Tests

Install testing dependencies:
```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom
```

## 🔒 Security

- Never commit API keys to version control
- Use environment variables for all sensitive data
- Implement rate limiting for production use
- Validate and sanitize all user inputs

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📖 Documentation

For detailed implementation guide and advanced features, see the [full documentation](AZURE_OPENAI_IMPLEMENTATION_GUIDE.md).

## 🆘 Support

- **Issues**: [GitHub Issues](https://github.com/your-username/ai-chat-starter/issues)
- **Discussions**: [GitHub Discussions](https://github.com/your-username/ai-chat-starter/discussions)
- **Email**: support@yoursite.com

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Azure OpenAI](https://azure.microsoft.com/en-us/products/cognitive-services/openai-service/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Heroicons](https://heroicons.com/)

---

**Happy building! 🚀**