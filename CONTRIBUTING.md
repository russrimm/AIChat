# Contributing to AI Chat Interface Template

First off, thank you for considering contributing to the AI Chat Interface Template! 🎉

It's people like you that make this template a great resource for the community.

## 📋 Table of Contents

- [Code of Conduct](#-code-of-conduct)
- [Getting Started](#-getting-started)
- [How Can I Contribute?](#-how-can-i-contribute)
- [Development Setup](#-development-setup)
- [Pull Request Process](#-pull-request-process)
- [Style Guidelines](#-style-guidelines)
- [Community](#-community)

## 🤝 Code of Conduct

This project and everyone participating in it is governed by our Code of Conduct. By participating, you are expected to uphold this code. Please report unacceptable behavior to the project maintainers.

## 🚀 Getting Started

- Make sure you have a [GitHub account](https://github.com/signup)
- Fork the repository on GitHub
- Check out the [issues](https://github.com/russrimm/AIChat/issues) for ways to contribute
- Read through the [implementation guide](./AZURE_OPENAI_IMPLEMENTATION_GUIDE.md)

## 💡 How Can I Contribute?

### 🐛 Reporting Bugs

Before creating bug reports, please check existing issues to avoid duplicates. When you create a bug report, include as many details as possible:

- Use the [bug report template](.github/ISSUE_TEMPLATE/bug_report.md)
- Include steps to reproduce the issue
- Provide your environment details (OS, Node version, etc.)
- Add screenshots if applicable

### 💫 Suggesting Enhancements

Enhancement suggestions are welcome! Please:

- Use the [feature request template](.github/ISSUE_TEMPLATE/feature_request.md)
- Explain why this enhancement would be useful
- Provide examples or mockups if applicable
- Consider the scope and impact on existing users

### 📝 Improving Documentation

Documentation improvements are always appreciated:

- Fix typos or grammar issues
- Add missing information
- Improve clarity and examples
- Update outdated information
- Add new guides or tutorials

### 🔧 Code Contributions

Ready to contribute code? Great! Here's what we're looking for:

- **Bug fixes**: Fix issues listed in GitHub Issues
- **Feature implementations**: Implement requested features
- **Performance improvements**: Optimize existing code
- **Test coverage**: Add or improve tests
- **Accessibility improvements**: Make the template more accessible

## 🛠️ Development Setup

1. **Fork and clone the repository**:
   ```bash
   git clone https://github.com/your-username/AIChat.git
   cd AIChat
   ```

2. **Run the setup script**:
   ```bash
   # Linux/Mac
   chmod +x setup.sh && ./setup.sh
   
   # Windows PowerShell
   .\setup.ps1
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   # Edit .env.local with your credentials
   ```

5. **Start development server**:
   ```bash
   npm run dev
   ```

6. **Run tests**:
   ```bash
   npm test
   ```

## 📥 Pull Request Process

1. **Create a branch** for your feature or bug fix:
   ```bash
   git checkout -b feature/amazing-feature
   # or
   git checkout -b fix/bug-description
   ```

2. **Make your changes** following our style guidelines

3. **Test thoroughly**:
   - Ensure all existing tests pass: `npm test`
   - Add new tests for your changes if applicable
   - Test in different environments (development, production build)
   - Verify TypeScript compilation: `npx tsc --noEmit`

4. **Update documentation** if needed:
   - Update README.md if you changed setup process
   - Update implementation guide for new features
   - Add/update code comments for complex logic

5. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat: add amazing new feature"
   
   # Use conventional commit format:
   # feat: new feature
   # fix: bug fix
   # docs: documentation changes
   # style: formatting changes
   # refactor: code restructuring
   # test: adding tests
   # chore: maintenance tasks
   ```

6. **Push to your fork**:
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Create a Pull Request**:
   - Use the [pull request template](.github/pull_request_template.md)
   - Link related issues
   - Provide clear description of changes
   - Add screenshots for UI changes

## 🎨 Style Guidelines

### TypeScript/JavaScript

- **Use TypeScript** for all new code
- **Follow existing patterns** in the codebase
- **Use meaningful variable names**
- **Add JSDoc comments** for public functions
- **Prefer const over let**, avoid var
- **Use async/await** over Promises where possible

### React Components

- **Use functional components** with hooks
- **Follow the existing component structure**:
  ```typescript
  // 1. Imports
  // 2. Types/Interfaces
  // 3. Component definition
  // 4. Export
  ```
- **Use proper TypeScript types** for props
- **Keep components focused and single-purpose**

### Styling

- **Use Tailwind CSS** for styling
- **Follow existing color scheme** and design patterns
- **Ensure responsive design** (mobile, tablet, desktop)
- **Consider accessibility** (ARIA labels, keyboard navigation)

### API Routes

- **Follow RESTful conventions**
- **Include proper error handling**
- **Use consistent response formats**
- **Add input validation**
- **Document with TypeScript types**

## 🧪 Testing Guidelines

- **Write tests** for new features and bug fixes
- **Test edge cases** and error conditions
- **Mock external dependencies** (Azure OpenAI, etc.)
- **Keep tests focused and readable**
- **Update tests** when modifying existing features

## 📚 Documentation Standards

- **Use clear, concise language**
- **Include code examples** where helpful
- **Keep documentation up-to-date** with code changes
- **Use proper Markdown formatting**
- **Add links to related sections**

## ⚡ Performance Considerations

- **Minimize bundle size** - avoid unnecessary dependencies
- **Optimize images and assets**
- **Use React.memo** for expensive components
- **Implement proper error boundaries**
- **Consider loading states** for better UX

## 🌐 Deployment & Production

- **Test production builds** locally: `npm run build && npm start`
- **Verify environment variables** work correctly
- **Test with different Azure OpenAI configurations**
- **Consider backward compatibility** for existing users

## 🤔 Questions?

- **Check existing issues** and documentation first
- **Ask questions** in GitHub Discussions
- **Join our community** discussions
- **Reach out** to maintainers if needed

## 🙏 Recognition

Contributors who make significant contributions will be:
- Added to the contributors list
- Mentioned in release notes
- Recognized in project documentation

## 📄 License

By contributing to this project, you agree that your contributions will be licensed under the same MIT License that covers the project.

---

**Thank you for contributing to make this template better for everyone! 🎉**