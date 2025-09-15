# 🚀 Ayoub Oublouch - Professional Portfolio

A modern, responsive portfolio website showcasing expertise in web development, AI/ML, and actuarial science. Built with Next.js 14, featuring an AI-powered chatbot, admin dashboard, and comprehensive project management.

## ✨ **Features**

### **🎨 Modern Design**
- Fully responsive across all devices
- Dark theme with accent colors
- Smooth animations and transitions
- Professional typography and spacing

### **🤖 AI-Powered Chatbot**
- Intelligent responses about services and experience
- WhatsApp integration for direct messaging
- Quick action buttons for common inquiries
- Real-time conversation flow

### **📊 Admin Dashboard**
- Secure password-protected access
- Dynamic content management
- Profile information updates
- Skills and projects management
- Real-time preview and editing

### **🔗 GitHub Integration**
- Automatic project fetching from GitHub
- Real-time repository updates
- Star and fork counts display
- Technology stack detection

### **📱 Contact & Communication**
- Multiple contact methods
- WhatsApp direct messaging
- Contact form with validation
- Social media integration
- FAQ section

### **🎯 SEO Optimized**
- Comprehensive meta tags
- Open Graph and Twitter Cards
- Structured data markup
- Performance optimized

## 🛠️ **Tech Stack**

### **Frontend**
- **Next.js 14** - React framework with App Router
- **React 18** - UI library with modern hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Radix UI** - Accessible component primitives

### **Backend & APIs**
- **Next.js API Routes** - Serverless functions
- **SWR** - Data fetching and caching
- **GitHub API** - Repository integration

### **UI Components**
- **Lucide React** - Icon library
- **React Icons** - Additional icons
- **Custom Components** - Reusable UI elements

### **Development Tools**
- **TypeScript** - Type safety
- **ESLint** - Code linting
- **PropTypes** - Runtime type checking
- **Hot Reload** - Development experience

## 🚀 **Quick Start**

### **Prerequisites**
- Node.js 18 or higher
- npm or yarn package manager
- Git

### **Installation**

1. **Clone the repository**
   ```bash
   git clone https://github.com/ayouboublouch/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your values:
   ```env
   GITHUB_USERNAME=your-github-username
   GITHUB_TOKEN=your-github-token
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 **Project Structure**

```
portfolio/
├── app/                    # Next.js App Router
│   ├── admin/             # Admin dashboard
│   ├── api/               # API routes
│   ├── contact/           # Contact page
│   ├── resume/            # Resume page
│   ├── services/          # Services page
│   ├── work/              # Work/Projects page
│   ├── layout.jsx         # Root layout
│   └── page.jsx           # Home page
├── components/            # React components
│   ├── ui/               # Reusable UI components
│   ├── AIChatbot.jsx     # AI chatbot component
│   ├── Footer.jsx        # Footer component
│   ├── ProjectsSection.jsx # Projects display
│   └── SkillsSection.jsx  # Skills display
├── public/               # Static assets
│   ├── resume/           # Resume PDFs
│   └── images/           # Images and media
├── styles/               # Global styles
└── lib/                  # Utility functions
```

## 🎨 **Customization**

### **Personal Information**
1. Access admin dashboard at `/admin`
2. Update profile details
3. Modify contact information
4. Add/remove skills and projects

### **Styling**
- Modify `tailwind.config.js` for theme colors
- Update CSS variables in `globals.css`
- Customize component styles in individual files

### **Content**
- Update text content in respective page files
- Add new projects via admin dashboard
- Modify AI chatbot responses in `AIChatbot.jsx`

## 🔧 **Available Scripts**

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run lint:fix     # Fix ESLint errors

# Deployment
npm run deploy       # Deploy to Vercel (if configured)
```

## 📊 **Performance**

### **Optimizations**
- Static site generation (SSG)
- Image optimization with Next.js Image
- Code splitting and lazy loading
- Minimal bundle size
- Fast loading times

### **Metrics**
- Lighthouse Score: 95+
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1

## 🔒 **Security**

### **Features**
- Environment variable protection
- Input validation and sanitization
- Secure admin access
- HTTPS enforcement
- Content Security Policy

### **Best Practices**
- Regular dependency updates
- Secure API endpoints
- Protected admin routes
- Input validation

## 🌐 **Deployment**

### **Vercel (Recommended)**
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically

### **Other Platforms**
- Netlify
- GitHub Pages
- AWS Amplify
- DigitalOcean App Platform

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed instructions.

## 📱 **Browser Support**

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 **Author**

**Ayoub Oublouch**
- Full Stack Developer & Actuarial Scientist
- Email: ayoub.oublouch@email.com
- LinkedIn: [linkedin.com/in/ayoub-oublouch](https://linkedin.com/in/ayoub-oublouch)
- GitHub: [github.com/ayouboublouch](https://github.com/ayouboublouch)

## 🙏 **Acknowledgments**

- Next.js team for the amazing framework
- Vercel for hosting and deployment
- Tailwind CSS for the utility-first approach
- Radix UI for accessible components
- Lucide for beautiful icons
- All open-source contributors

---

## 📞 **Support**

If you have any questions or need help with deployment, please:

1. Check the [DEPLOYMENT.md](./DEPLOYMENT.md) guide
2. Review the troubleshooting section
3. Open an issue on GitHub
4. Contact via email or LinkedIn

---

**Built with ❤️ by Ayoub Oublouch**

*Last updated: December 2024*