# Portfolio Deployment Guide

## 🚀 **Deployment Instructions**

### **Prerequisites**
- Node.js 18+ installed
- Git configured
- Vercel account (recommended) or other hosting platform
- GitHub repository set up

### **1. Environment Setup**

#### **Local Development**
```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local

# Update .env.local with your actual values:
GITHUB_USERNAME=ayouboublouch
GITHUB_TOKEN=your-github-token-here
```

#### **GitHub Token Setup**
1. Go to GitHub Settings > Developer settings > Personal access tokens
2. Generate new token with `public_repo` scope
3. Add token to `.env.local`

### **2. Pre-Deployment Checklist**

#### **Content Updates**
- [ ] Update contact information in admin dashboard
- [ ] Add your actual resume PDF to `/public/resume/`
- [ ] Update social media links
- [ ] Add project images to `/public/images/projects/`
- [ ] Customize personal information

#### **Testing**
- [ ] Test all pages locally (`npm run dev`)
- [ ] Verify all links work correctly
- [ ] Test contact form functionality
- [ ] Test AI chatbot responses
- [ ] Test admin dashboard access

### **3. Vercel Deployment (Recommended)**

#### **Option A: Vercel CLI**
```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Set environment variables
vercel env add GITHUB_USERNAME
vercel env add GITHUB_TOKEN
```

#### **Option B: Vercel Dashboard**
1. Connect your GitHub repository to Vercel
2. Import project from GitHub
3. Set environment variables in Vercel dashboard:
   - `GITHUB_USERNAME`: your-github-username
   - `GITHUB_TOKEN`: your-github-token
4. Deploy

### **4. Alternative Deployment Options**

#### **Netlify**
```bash
# Build the project
npm run build

# Deploy to Netlify
npx netlify deploy --prod --dir=out
```

#### **GitHub Pages**
```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts:
"deploy": "gh-pages -d out"

# Deploy
npm run build
npm run deploy
```

### **5. Post-Deployment Configuration**

#### **Domain Setup**
1. Add custom domain in hosting platform
2. Update DNS records
3. Configure SSL certificate

#### **Environment Variables**
Ensure all environment variables are set in production:
- `GITHUB_USERNAME`
- `GITHUB_TOKEN`
- `NEXT_PUBLIC_SITE_URL` (optional)

#### **Performance Optimization**
- Enable compression
- Set up CDN
- Configure caching headers
- Optimize images

### **6. Monitoring & Maintenance**

#### **Analytics Setup**
- Google Analytics
- Vercel Analytics (if using Vercel)
- Hotjar or similar for user behavior

#### **Backup Strategy**
- Regular database backups (if using database)
- Code repository backups
- Environment variable backups

#### **Security**
- Regular dependency updates
- Security headers configuration
- Rate limiting for API endpoints

## 🔧 **Maintenance Instructions**

### **Regular Updates**

#### **Content Updates**
1. Access admin dashboard at `/admin`
2. Update profile information
3. Add new projects
4. Update skills and experience
5. Save changes

#### **Code Updates**
```bash
# Pull latest changes
git pull origin main

# Install new dependencies
npm install

# Test locally
npm run dev

# Deploy
npm run build
vercel --prod
```

#### **Dependency Updates**
```bash
# Check for outdated packages
npm outdated

# Update packages
npm update

# Test after updates
npm run build
npm run dev
```

### **Troubleshooting**

#### **Common Issues**

**Build Failures**
- Check for TypeScript errors
- Verify all imports are correct
- Ensure all environment variables are set

**Runtime Errors**
- Check browser console for errors
- Verify API endpoints are working
- Check environment variable values

**Performance Issues**
- Optimize images
- Check bundle size
- Enable compression

#### **Support**
- Check Next.js documentation
- Review Vercel/Netlify logs
- Test locally first

## 📊 **Performance Metrics**

### **Target Metrics**
- First Contentful Paint: < 1.5s
- Largest Contentful Paint: < 2.5s
- Cumulative Layout Shift: < 0.1
- First Input Delay: < 100ms

### **Monitoring Tools**
- Google PageSpeed Insights
- Vercel Analytics
- Lighthouse CI

## 🔒 **Security Considerations**

### **Environment Variables**
- Never commit `.env.local` to version control
- Use strong, unique tokens
- Rotate tokens regularly

### **API Security**
- Rate limiting on API endpoints
- Input validation
- Error handling without sensitive data exposure

### **Content Security**
- Regular content audits
- Secure admin access
- Backup verification

## 📝 **Documentation Updates**

### **When to Update**
- After adding new features
- When changing deployment process
- After security updates
- When adding new integrations

### **What to Document**
- New features and their usage
- Configuration changes
- Troubleshooting steps
- Performance optimizations

---

## 🎯 **Quick Start Checklist**

- [ ] Clone repository
- [ ] Install dependencies (`npm install`)
- [ ] Set up environment variables
- [ ] Test locally (`npm run dev`)
- [ ] Update content via admin dashboard
- [ ] Build project (`npm run build`)
- [ ] Deploy to hosting platform
- [ ] Configure custom domain
- [ ] Set up monitoring
- [ ] Test production deployment

---

**Last Updated:** December 2024  
**Version:** 1.0.0  
**Maintainer:** Ayoub Oublouch
