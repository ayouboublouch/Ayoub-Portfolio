# Portfolio Testing Guide

## 🧪 Comprehensive Testing Checklist

### Pre-Deployment Testing

#### 1. **Local Development Testing**
```bash
# Start development server
npm run dev

# Test on different ports if needed
npm run dev -- --port 3001
```

**Test URLs:**
- Main Portfolio: `http://localhost:3000`
- Admin Dashboard: `http://localhost:3000/admin`
- Services: `http://localhost:3000/services`
- Resume: `http://localhost:3000/resume`
- Work: `http://localhost:3000/work`
- Contact: `http://localhost:3000/contact`

#### 2. **Admin Dashboard Testing**

**Authentication:**
- [ ] Login with correct password (`admin123`)
- [ ] Login fails with incorrect password
- [ ] Dashboard loads after successful login

**Profile Management:**
- [ ] Update personal information (name, title, email, phone)
- [ ] Update bio and location
- [ ] Update social media links
- [ ] Upload profile image (test with different formats: JPG, PNG, WebP)
- [ ] Upload resume file (test with PDF)
- [ ] Changes save successfully
- [ ] Changes reflect on main site immediately

**Skills Management:**
- [ ] Add new skills to existing categories
- [ ] Remove skills from categories
- [ ] Skills update across all pages
- [ ] Skills display correctly in Skills section

**Projects Management:**
- [ ] Add new projects
- [ ] Edit existing project details
- [ ] Delete projects
- [ ] Mark projects as featured
- [ ] Projects appear in Projects section
- [ ] GitHub projects integration works

**Settings Management:**
- [ ] Update admin password
- [ ] Update GitHub username
- [ ] Toggle analytics on/off
- [ ] Toggle email notifications
- [ ] Update site title and description

**Messages Management:**
- [ ] View contact form messages
- [ ] Mark messages as read
- [ ] Messages display correctly

#### 3. **Frontend Functionality Testing**

**Navigation:**
- [ ] All navigation links work
- [ ] Mobile menu functions properly
- [ ] Smooth scrolling between sections
- [ ] Back to top button works

**Interactive Elements:**
- [ ] AI Chatbot opens and closes
- [ ] Contact form submits successfully
- [ ] Download resume button works
- [ ] Social media links open correctly
- [ ] Project links open in new tabs
- [ ] WhatsApp integration works

**Responsive Design:**
- [ ] Test on desktop (1920x1080, 1366x768)
- [ ] Test on tablet (768x1024, 1024x768)
- [ ] Test on mobile (375x667, 414x896)
- [ ] All elements scale properly
- [ ] Text remains readable
- [ ] Images display correctly

**Performance Testing:**
- [ ] Page load times under 3 seconds
- [ ] Images load properly
- [ ] Animations are smooth
- [ ] No console errors
- [ ] No broken links

#### 4. **Data Synchronization Testing**

**Profile Data:**
- [ ] Name updates across all pages
- [ ] Title updates in hero section
- [ ] Bio updates in hero section
- [ ] Contact info updates in footer and contact page
- [ ] Social links update in footer and hero section

**Skills Data:**
- [ ] Skills update in Skills section
- [ ] Skills update in Resume page
- [ ] Skills update in admin dashboard

**Projects Data:**
- [ ] Projects appear in Projects section
- [ ] Projects appear in Work page
- [ ] Featured projects display correctly
- [ ] Project filtering works

#### 5. **API Testing**

**Profile API:**
```bash
# Test profile data retrieval
curl http://localhost:3000/api/admin/profile

# Test profile data update
curl -X PUT http://localhost:3000/api/admin/profile \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Name","email":"test@example.com"}'
```

**Skills API:**
```bash
# Test skills data retrieval
curl http://localhost:3000/api/admin/skills

# Test skills data update
curl -X PUT http://localhost:3000/api/admin/skills \
  -H "Content-Type: application/json" \
  -d '{"Frontend Development":["React","Vue"]}'
```

**Projects API:**
```bash
# Test projects data retrieval
curl http://localhost:3000/api/admin/projects

# Test project creation
curl -X POST http://localhost:3000/api/admin/projects \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Project","description":"Test Description"}'
```

**File Upload API:**
```bash
# Test file upload
curl -X POST http://localhost:3000/api/admin/upload \
  -F "file=@test-image.jpg" \
  -F "type=profile"
```

#### 6. **Analytics Testing**

**Page View Tracking:**
- [ ] Page views are tracked
- [ ] Unique visitors are counted
- [ ] Scroll depth is tracked
- [ ] Time on page is tracked

**Interaction Tracking:**
- [ ] Button clicks are tracked
- [ ] Link clicks are tracked
- [ ] Form submissions are tracked

**Analytics Dashboard:**
- [ ] Analytics data displays in admin dashboard
- [ ] Real-time updates work
- [ ] Data persists between sessions

### Production Deployment Testing

#### 1. **Vercel Deployment**

**Environment Variables:**
```bash
# Set in Vercel dashboard
GITHUB_TOKEN=your_github_token
NEXT_PUBLIC_SITE_URL=https://your-domain.vercel.app
```

**Deployment Steps:**
1. Connect GitHub repository to Vercel
2. Set environment variables
3. Deploy to production
4. Test all functionality on live site

#### 2. **Domain Configuration**

**Custom Domain:**
- [ ] Domain points to Vercel deployment
- [ ] SSL certificate is active
- [ ] HTTPS redirects work
- [ ] All pages load correctly

**SEO Testing:**
- [ ] Meta tags are present
- [ ] Open Graph tags work
- [ ] Twitter Card tags work
- [ ] Sitemap is generated
- [ ] Robots.txt is present

#### 3. **Performance Testing**

**Lighthouse Audit:**
- [ ] Performance score > 90
- [ ] Accessibility score > 90
- [ ] Best Practices score > 90
- [ ] SEO score > 90

**Core Web Vitals:**
- [ ] LCP (Largest Contentful Paint) < 2.5s
- [ ] FID (First Input Delay) < 100ms
- [ ] CLS (Cumulative Layout Shift) < 0.1

#### 4. **Security Testing**

**Authentication:**
- [ ] Admin dashboard is password protected
- [ ] Password can be changed
- [ ] Session management works
- [ ] No unauthorized access possible

**File Upload Security:**
- [ ] Only allowed file types can be uploaded
- [ ] File size limits are enforced
- [ ] Malicious files are rejected
- [ ] Uploaded files are stored securely

**API Security:**
- [ ] API endpoints are protected
- [ ] Input validation works
- [ ] No SQL injection vulnerabilities
- [ ] CORS is configured correctly

### Post-Deployment Monitoring

#### 1. **Analytics Monitoring**

**Track Key Metrics:**
- Daily page views
- Unique visitors
- Bounce rate
- Most visited pages
- User engagement time

**Set Up Alerts:**
- High bounce rate alerts
- Error rate monitoring
- Performance degradation alerts

#### 2. **Error Monitoring**

**Monitor For:**
- JavaScript errors
- API errors
- 404 errors
- Server errors
- Database errors

#### 3. **Uptime Monitoring**

**Check:**
- Site availability
- Response times
- Server status
- Database connectivity

### Maintenance Testing

#### 1. **Regular Updates**

**Weekly:**
- [ ] Check for new contact messages
- [ ] Review analytics data
- [ ] Test all major functionality
- [ ] Update content if needed

**Monthly:**
- [ ] Security updates
- [ ] Performance optimization
- [ ] Content updates
- [ ] Backup verification

#### 2. **Backup Testing**

**Data Backup:**
- [ ] Profile data is backed up
- [ ] Projects data is backed up
- [ ] Settings data is backed up
- [ ] Analytics data is backed up

**File Backup:**
- [ ] Uploaded images are backed up
- [ ] Resume files are backed up
- [ ] Static assets are backed up

### Troubleshooting Common Issues

#### 1. **Build Errors**

**Common Issues:**
- Missing dependencies
- TypeScript errors
- Import/export errors
- Environment variable issues

**Solutions:**
```bash
# Clear cache and reinstall
rm -rf .next node_modules package-lock.json
npm install
npm run build
```

#### 2. **Runtime Errors**

**Common Issues:**
- API route errors
- Database connection errors
- File upload errors
- Authentication errors

**Debug Steps:**
1. Check browser console for errors
2. Check server logs
3. Verify API endpoints
4. Test with different data

#### 3. **Performance Issues**

**Common Issues:**
- Slow page loads
- Large bundle sizes
- Unoptimized images
- Inefficient queries

**Solutions:**
- Optimize images
- Implement code splitting
- Use lazy loading
- Optimize database queries

### Test Data

#### Sample Profile Data
```json
{
  "name": "Ayoub Oublouch",
  "title": "Full Stack Developer & Actuarial Scientist",
  "email": "ayoub.oublouch@email.com",
  "phone": "+1 (555) 123-4567",
  "location": "Morocco",
  "bio": "Motivated and passionate web developer with solid expertise in modern web development.",
  "linkedin": "https://linkedin.com/in/ayoub-oublouch",
  "github": "https://github.com/ayouboublouch",
  "twitter": "https://twitter.com/ayoub_dev",
  "instagram": "https://instagram.com/ayoub._.oh"
}
```

#### Sample Project Data
```json
{
  "name": "AI-Powered Risk Assessment Platform",
  "description": "A comprehensive platform that combines machine learning algorithms with actuarial science.",
  "type": "AI/ML & Actuarial",
  "technologies": ["Python", "TensorFlow", "React", "Node.js"],
  "url": "https://ai-risk-platform.demo.com",
  "github": "https://github.com/ayouboublouch/ai-risk-platform",
  "featured": true,
  "status": "Completed"
}
```

### Success Criteria

#### ✅ **All Tests Must Pass:**
- [ ] All functionality works as expected
- [ ] No critical errors or bugs
- [ ] Performance meets requirements
- [ ] Security measures are in place
- [ ] Data synchronization works
- [ ] Analytics tracking functions
- [ ] Admin dashboard is fully functional
- [ ] Mobile responsiveness is perfect
- [ ] SEO optimization is complete
- [ ] Production deployment is successful

#### 📊 **Performance Benchmarks:**
- Page load time < 3 seconds
- Lighthouse score > 90
- Mobile-friendly score > 95
- Zero critical accessibility issues
- 99.9% uptime

#### 🔒 **Security Requirements:**
- Admin dashboard is secure
- File uploads are safe
- API endpoints are protected
- No data leaks
- HTTPS is enforced

This comprehensive testing guide ensures your portfolio is robust, secure, and ready for production deployment!
