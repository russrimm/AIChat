# AI Chat Interface Template - Setup Script for Windows PowerShell
# This script automatically sets up your development environment

param(
    [switch]$SkipGit,
    [switch]$Verbose
)

$ErrorActionPreference = "Stop"

function Write-Step {
    param([string]$Message)
    Write-Host $Message -ForegroundColor Cyan
}

function Write-Success {
    param([string]$Message)
    Write-Host $Message -ForegroundColor Green
}

function Write-Warning {
    param([string]$Message)
    Write-Host $Message -ForegroundColor Yellow
}

function Write-Error {
    param([string]$Message)
    Write-Host $Message -ForegroundColor Red
}

Write-Step "🚀 Setting up AI Chat Interface Template..."
Write-Host ""

# Check Node.js version
Write-Step "📋 Checking prerequisites..."

try {
    $nodeVersion = node --version
    $versionNumber = [version]($nodeVersion -replace 'v', '')
    
    if ($versionNumber.Major -lt 18) {
        Write-Error "❌ Node.js version 18+ is required. You have version $nodeVersion"
        Write-Host "Please update Node.js from https://nodejs.org/"
        exit 1
    }
    
    Write-Success "✅ Node.js $nodeVersion is installed"
}
catch {
    Write-Error "❌ Node.js is not installed. Please install Node.js 18+ from https://nodejs.org/"
    exit 1
}

# Check npm
try {
    $npmVersion = npm --version
    Write-Success "✅ npm $npmVersion is installed"
}
catch {
    Write-Error "❌ npm is not installed"
    exit 1
}

Write-Host ""

# Install dependencies
Write-Step "📦 Installing dependencies..."
try {
    if ($Verbose) {
        npm install --verbose
    } else {
        npm install
    }
    Write-Success "✅ Dependencies installed successfully"
}
catch {
    Write-Error "❌ Failed to install dependencies"
    Write-Host "Error details: $_"
    exit 1
}

Write-Host ""

# Create .env.local from template
Write-Step "🔧 Setting up environment configuration..."

if (!(Test-Path ".env.local")) {
    if (Test-Path ".env.example") {
        Copy-Item ".env.example" ".env.local"
        Write-Success "✅ Created .env.local from template"
    }
    else {
        Write-Step "📝 Creating .env.local template..."
        
        $envContent = @'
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
'@
        
        $envContent | Out-File -FilePath ".env.local" -Encoding UTF8
        Write-Success "✅ Created .env.local template"
    }
}
else {
    Write-Host "ℹ️  .env.local already exists, skipping creation" -ForegroundColor Blue
}

Write-Host ""

# Verify TypeScript setup
Write-Step "🔍 Verifying TypeScript configuration..."
try {
    npx tsc --noEmit
    Write-Success "✅ TypeScript configuration is valid"
}
catch {
    Write-Warning "⚠️  TypeScript validation found issues, but setup will continue"
    if ($Verbose) {
        Write-Host "TypeScript error details: $_"
    }
}

Write-Host ""

# Create initial git setup if not already initialized
if (!(Test-Path ".git") -and !$SkipGit) {
    Write-Step "🔧 Initializing Git repository..."
    try {
        git init
        git add .
        git commit -m "Initial commit from AI Chat Interface Template"
        Write-Success "✅ Git repository initialized"
    }
    catch {
        Write-Warning "⚠️  Git initialization failed, but setup will continue"
        if ($Verbose) {
            Write-Host "Git error details: $_"
        }
    }
    Write-Host ""
}

Write-Success "🎉 Setup completed successfully!"
Write-Host ""
Write-Step "📝 Next steps:"
Write-Host "1. Edit .env.local with your Azure OpenAI credentials"
Write-Host "2. Run 'npm run dev' to start the development server"
Write-Host "3. Open http://localhost:3000 in your browser"
Write-Host ""
Write-Step "📚 Documentation:"
Write-Host "• Implementation Guide: AZURE_OPENAI_IMPLEMENTATION_GUIDE.md"
Write-Host "• README: README.md"
Write-Host ""
Write-Step "🆘 Need help?"
Write-Host "• GitHub Issues: https://github.com/russrimm/AIChat/issues"
Write-Host "• Documentation: ./docs/"
Write-Host ""
Write-Success "Happy coding! 🚀"

# Pause to let user read the output
Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")