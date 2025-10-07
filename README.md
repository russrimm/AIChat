# 🤖 Azure OpenAI Chat Interface - GitHub Template

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frussrimm%2FAIChat&env=AZURE_API_KEY,AZURE_ENDPOINT,AZURE_DEFAULT_DEPLOYMENT&envDescription=Azure%20OpenAI%20credentials%20required&envLink=https%3A%2F%2Fdocs.microsoft.com%2Fen-us%2Fazure%2Fcognitive-services%2Fopenai%2F&project-name=my-ai-chat&repository-name=my-ai-chat)
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/russrimm/AIChat)

> **🎯 A complete, production-ready AI chat interface template with Azure OpenAI integration**

Perfect for building customer support bots, AI assistants, interactive chat applications, or any AI-powered conversational interface.

## ✨ **Live Demo**

🚀 **[View Live Demo](https://ai-chat-starter.vercel.app)** | 📚 **[Full Documentation](./AZURE_OPENAI_IMPLEMENTATION_GUIDE.md)**

## 🎯 **What You Get**

- 🚀 **Modern React/Next.js Interface** - Dark theme, animations, responsive design
- 🤖 **Multi-Model Support** - Switch between GPT-4o, custom deployments
- 💬 **Real-time Chat** - Instant messaging with typing indicators
- 📱 **Mobile Ready** - Fully responsive with touch-friendly controls
- ⚡ **5-Minute Setup** - Get running quickly with our setup script
- 🔒 **Production Ready** - Security, error handling, validation included
- 🎨 **Fully Customizable** - Easy theming and component architecture

## 🚀 **Quick Start (2 Methods)**

### Method 1: Use This Template (Recommended)
1. **Click "Use this template" button** above ⬆️
2. **Clone your new repository**
3. **Run the setup script**:
   ```bash
   # Windows (PowerShell)
   .\setup.ps1
   
   # Linux/Mac
   chmod +x setup.sh && ./setup.sh
   ```
4. **Add your Azure OpenAI credentials** to `.env.local`
5. **Start developing**: `npm run dev`

### Method 2: Manual Setup
```bash
# 1. Clone this repository
git clone https://github.com/russrimm/AIChat.git my-ai-chat
cd my-ai-chat

# 2. Install dependencies
npm install

# 3. Copy environment template
cp .env.example .env.local

# 4. Add your Azure OpenAI credentials to .env.local
# 5. Start development server
npm run dev
```

## 📋 **Prerequisites**

- **Node.js 18+** ([Download here](https://nodejs.org/))
- **Azure OpenAI API Access** ([Get access](https://azure.microsoft.com/en-us/products/cognitive-services/openai-service))
- **Basic React knowledge** (helpful but not required)

## 🔧 **Configuration**

### **Required Environment Variables**
```bash
# Azure OpenAI Configuration
AZURE_API_KEY=your_azure_openai_api_key
AZURE_ENDPOINT=https://your-resource.openai.azure.com/openai/v1
AZURE_DEFAULT_DEPLOYMENT=your-deployment-name

# Optional: Multiple Deployments
AZURE_DEPLOYMENTS=gpt-4o:GPT-4o,gpt-35-turbo:GPT-3.5 Turbo

# Optional: OpenAI Fallback
OPENAI_API_KEY=your_openai_api_key
```

### **Customization**
- **Colors/Theme**: Edit `tailwind.config.js` and `src/app/globals.css`
- **Models**: Update `AZURE_DEPLOYMENTS` environment variable
- **UI Components**: Modify files in `src/app/components/`
- **API Logic**: Update `src/utils/openai.ts` and `src/app/api/`

## 🏗️ **Project Structure**

```
├── src/
│   ├── app/
│   │   ├── api/              # API routes
│   │   ├── components/       # React components
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Home page
│   └── utils/
│       └── openai.ts         # Azure OpenAI integration
├── .env.example              # Environment template
├── setup.sh                  # Linux/Mac setup script
├── setup.ps1                 # Windows setup script
└── package.json
```

## 🔒 **Security Best Practices**

- ✅ Environment variables for API keys
- ✅ Server-side API calls only
- ✅ Input validation and sanitization
- ✅ Rate limiting ready
- ✅ Error handling without exposing secrets

## 🚀 **Deployment Options**

### **Vercel (Recommended)**
1. **Click the "Deploy with Vercel" button** above
2. **Add environment variables** in Vercel dashboard
3. **Deploy!** Your app will be live in minutes

### **Netlify**
1. **Click the "Deploy to Netlify" button** above
2. **Add environment variables** in Netlify dashboard
3. **Build command**: `npm run build`
4. **Publish directory**: `out` (if using static export)

### **Manual Deployment**
```bash
# Build the project
npm run build

# Deploy to your hosting provider
# (Copy the .next folder or out folder for static export)
```

## 🧪 **Testing**

```bash
# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Run E2E tests
npm run test:e2e
```

## � **Documentation**

- **[Complete Implementation Guide](./AZURE_OPENAI_IMPLEMENTATION_GUIDE.md)** - Detailed setup and customization
- **[API Reference](./docs/api-reference.md)** - API endpoints and usage
- **[Component Documentation](./docs/components.md)** - UI component details
- **[Deployment Guide](./docs/deployment.md)** - Production deployment options

## 🤝 **Contributing**

1. **Fork the repository**
2. **Create your feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit your changes**: `git commit -m 'Add amazing feature'`
4. **Push to the branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

## 🆘 **Support**

- **🐛 Bug Reports**: [Create an issue](https://github.com/russrimm/AIChat/issues/new?template=bug_report.md)
- **💡 Feature Requests**: [Request a feature](https://github.com/russrimm/AIChat/issues/new?template=feature_request.md)
- **💬 Discussions**: [GitHub Discussions](https://github.com/russrimm/AIChat/discussions)
- **📧 Email**: [your-email@example.com](mailto:your-email@example.com)

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🌟 **Showcase**

Built something amazing with this template? [Add it to our showcase!](https://github.com/russrimm/AIChat/discussions/categories/showcase)

---

**⭐ If this template helped you, please give it a star!**