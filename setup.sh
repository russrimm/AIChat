#!/bin/bash

# AI Chat Interface Template - Setup Script for Linux/macOS
# This script automatically sets up your development environment

set -e  # Exit on any error

echo "🚀 Setting up AI Chat Interface Template..."
echo ""

# Check Node.js version
echo "📋 Checking prerequisites..."
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
fi

NODE_VERSION=$(node --version | cut -d 'v' -f 2 | cut -d '.' -f 1)
if [ "$NODE_VERSION" -lt 18 ]; then
    echo "❌ Node.js version 18+ is required. You have version $(node --version)"
    echo "Please update Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js $(node --version) is installed"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed"
    exit 1
fi

echo "✅ npm $(npm --version) is installed"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
if npm install; then
    echo "✅ Dependencies installed successfully"
else
    echo "❌ Failed to install dependencies"
    exit 1
fi
echo ""

# Create .env.local from template
echo "🔧 Setting up environment configuration..."
if [ ! -f ".env.local" ]; then
    if [ -f ".env.example" ]; then
        cp .env.example .env.local
        echo "✅ Created .env.local from template"
    else
        echo "📝 Creating .env.local template..."
        cat > .env.local << 'EOL'
# =============================
# AI Provider Configuration
# =============================

# Azure OpenAI (Primary - takes precedence if both Azure + OpenAI vars are set)
AZURE_API_KEY=your_azure_openai_api_key_here
AZURE_ENDPOINT=https://your-resource.openai.azure.com/openai/v1
AZURE_DEFAULT_DEPLOYMENT=your-deployment-name
AZURE_API_VERSION=v1
AZURE_MODEL=
AZURE_DEPLOYMENTS=deployment1:Display Name 1,deployment2:Display Name 2

# Standard OpenAI (Fallback)
OPENAI_API_KEY=your_openai_api_key_here

# =============================
# Application Configuration
# =============================
NEXT_PUBLIC_APP_URL=http://localhost:3000
NEXT_PUBLIC_APP_NAME="AI Chat Interface"
NEXT_PUBLIC_APP_VERSION=1.0.0

NODE_ENV=development
EOL
        echo "✅ Created .env.local template"
    fi
else
    echo "ℹ️  .env.local already exists, skipping creation"
fi
echo ""

# Verify TypeScript setup
echo "🔍 Verifying TypeScript configuration..."
if npx tsc --noEmit; then
    echo "✅ TypeScript configuration is valid"
else
    echo "⚠️  TypeScript validation found issues, but setup will continue"
fi
echo ""

# Create initial git setup if not already initialized
if [ ! -d ".git" ]; then
    echo "🔧 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit from AI Chat Interface Template"
    echo "✅ Git repository initialized"
    echo ""
fi

echo "🎉 Setup completed successfully!"
echo ""
echo "📝 Next steps:"
echo "1. Edit .env.local with your Azure OpenAI credentials"
echo "2. Run 'npm run dev' to start the development server"
echo "3. Open http://localhost:3000 in your browser"
echo ""
echo "📚 Documentation:"
echo "• Implementation Guide: AZURE_OPENAI_IMPLEMENTATION_GUIDE.md"
echo "• README: README.md"
echo ""
echo "🆘 Need help?"
echo "• GitHub Issues: https://github.com/russrimm/AIChat/issues"
echo "• Documentation: ./docs/"
echo ""
echo "Happy coding! 🚀"