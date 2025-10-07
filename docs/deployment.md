# Deployment Guide

This guide covers various deployment options for your AI Chat Interface Template.

## 🚀 **Quick Deployment Options**

### **Vercel (Recommended)**

Vercel provides the easiest deployment experience with automatic deployments from GitHub.

#### **One-Click Deploy**
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2Frussrimm%2FAIChat&env=AZURE_API_KEY,AZURE_ENDPOINT,AZURE_DEFAULT_DEPLOYMENT&envDescription=Azure%20OpenAI%20credentials%20required&envLink=https%3A%2F%2Fdocs.microsoft.com%2Fen-us%2Fazure%2Fcognitive-services%2Fopenai%2F&project-name=my-ai-chat&repository-name=my-ai-chat)

#### **Manual Vercel Deployment**
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy to Vercel
vercel

# For production deployment
vercel --prod
```

### **Netlify**

#### **One-Click Deploy**
[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start/deploy?repository=https://github.com/russrimm/AIChat)

#### **Manual Netlify Deployment**
```bash
# Build the project for static export
npm run build

# Install Netlify CLI
npm install -g netlify-cli

# Deploy to Netlify
netlify deploy --dir=out --prod
```

---

## ⚙️ **Environment Variables Setup**

### **Required Variables**
All deployment platforms need these environment variables:

```bash
AZURE_API_KEY=your_azure_openai_api_key
AZURE_ENDPOINT=https://your-resource.openai.azure.com/openai/v1
AZURE_DEFAULT_DEPLOYMENT=your-deployment-name
```

### **Optional Variables**
```bash
AZURE_DEPLOYMENTS=gpt-4o:GPT-4o,gpt-35-turbo:GPT-3.5 Turbo
OPENAI_API_KEY=your_openai_fallback_key
NEXT_PUBLIC_APP_NAME="Your App Name"
```

### **Platform-Specific Setup**

#### **Vercel Environment Variables**
1. Go to your Vercel dashboard
2. Select your project
3. Go to Settings → Environment Variables
4. Add each variable with appropriate values

#### **Netlify Environment Variables**
1. Go to your Netlify dashboard
2. Select your site
3. Go to Site settings → Environment variables
4. Add each variable with appropriate values

---

## 🏗️ **Build Configuration**

### **Next.js Configuration**
Ensure your `next.config.js` is properly configured:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  // For static export (if using Netlify or static hosting)
  output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true
  },
  
  // For server deployment (Vercel, etc.)
  // Remove the above and use default settings
}

module.exports = nextConfig
```

### **Package.json Scripts**
Ensure these scripts are in your `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "export": "next export"
  }
}
```

---

## 🔧 **Advanced Deployment Options**

### **Docker Deployment**

Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine AS base

# Install dependencies only when needed
FROM base AS deps
RUN apk add --no-cache libc6-compat
WORKDIR /app

# Install dependencies based on the preferred package manager
COPY package.json yarn.lock* package-lock.json* pnpm-lock.yaml* ./
RUN \
  if [ -f yarn.lock ]; then yarn --frozen-lockfile; \
  elif [ -f package-lock.json ]; then npm ci; \
  elif [ -f pnpm-lock.yaml ]; then yarn global add pnpm && pnpm i --frozen-lockfile; \
  else echo "Lockfile not found." && exit 1; \
  fi

# Rebuild the source code only when needed
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

# Production image, copy all the files and run next
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public

# Automatically leverage output traces to reduce image size
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

ENV PORT 3000
ENV HOSTNAME "0.0.0.0"

CMD ["node", "server.js"]
```

Build and run:
```bash
docker build -t ai-chat-interface .
docker run -p 3000:3000 --env-file .env.local ai-chat-interface
```

### **Railway Deployment**
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login and deploy
railway login
railway deploy
```

### **DigitalOcean App Platform**
1. Connect your GitHub repository
2. Set environment variables in the dashboard
3. Deploy automatically on push

---

## 🔒 **Production Security Checklist**

### **Environment Variables**
- [ ] All API keys are set in production environment
- [ ] No sensitive values in source code
- [ ] Different credentials for development/production
- [ ] API keys have appropriate permissions only

### **HTTPS & Security Headers**
- [ ] Force HTTPS in production
- [ ] Set Content Security Policy headers
- [ ] Enable HSTS (HTTP Strict Transport Security)
- [ ] Configure CORS appropriately

### **Performance**
- [ ] Enable compression (gzip/brotli)
- [ ] Set proper caching headers
- [ ] Optimize images and assets
- [ ] Monitor bundle size

### **Monitoring**
- [ ] Set up error logging (Sentry, LogRocket)
- [ ] Monitor API usage and costs
- [ ] Set up uptime monitoring
- [ ] Configure alerts for errors

---

## 📊 **Performance Optimization**

### **Bundle Analysis**
```bash
# Analyze bundle size
npm install -g @next/bundle-analyzer
ANALYZE=true npm run build
```

### **Image Optimization**
- Use Next.js Image component for automatic optimization
- Compress images before including in project
- Use appropriate image formats (WebP, AVIF)

### **Code Splitting**
- Use dynamic imports for large components
- Implement lazy loading where appropriate
- Separate vendor bundles

---

## 🐛 **Troubleshooting Deployment**

### **Common Issues**

#### **Build Failures**
```bash
# Check TypeScript errors
npx tsc --noEmit

# Check linting
npm run lint

# Verify all dependencies are installed
npm install
```

#### **Environment Variable Issues**
- Ensure all required variables are set
- Check variable names match exactly
- Verify values don't have extra spaces or quotes

#### **API Route Failures**
- Check that API routes work locally first
- Verify serverless function limits (Vercel: 10s timeout)
- Check for CORS issues in production

#### **Static Export Issues**
- Remove server-side features for static export
- Use `getStaticProps` instead of `getServerSideProps`
- Check for dynamic routes compatibility

### **Debug Commands**
```bash
# Check production build locally
npm run build && npm start

# Test static export
npm run build && npm run export

# Check for missing dependencies
npm ls --depth=0
```

---

## 📈 **Scaling Considerations**

### **Rate Limiting**
Implement rate limiting for API routes:
```typescript
// Example rate limiting middleware
import rateLimit from 'express-rate-limit'

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
})
```

### **Caching Strategy**
- Cache API responses when appropriate
- Use CDN for static assets
- Implement Redis for session storage if needed

### **Database Integration**
For production apps, consider:
- Message history storage
- User authentication
- Usage analytics
- Configuration management

---

## 🎯 **Production Checklist**

Before going live:

### **Testing**
- [ ] Test all features in production environment
- [ ] Verify API integrations work correctly
- [ ] Test mobile responsiveness
- [ ] Check accessibility compliance
- [ ] Load test the application

### **Documentation**
- [ ] Update README with production URL
- [ ] Document any custom configuration
- [ ] Create user guide if needed
- [ ] Set up changelog for updates

### **Maintenance**
- [ ] Set up automated backups
- [ ] Plan for security updates
- [ ] Monitor dependency vulnerabilities
- [ ] Schedule regular API key rotation

---

**Your AI Chat Interface is now ready for production! 🚀**