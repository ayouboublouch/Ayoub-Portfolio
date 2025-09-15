# Portfolio Setup Instructions

## Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```env
# GitHub Integration
GITHUB_USERNAME=your-github-username
GITHUB_TOKEN=your-github-token

# Optional: For enhanced GitHub API rate limits
# GITHUB_CLIENT_ID=your-github-client-id
# GITHUB_CLIENT_SECRET=your-github-client-secret

# Database (if you want to use a real database instead of in-memory storage)
# DATABASE_URL=your-database-connection-string

# AI Integration (for OpenAI API)
# OPENAI_API_KEY=your-openai-api-key
```

## Getting GitHub Token

1. Go to GitHub Settings > Developer settings > Personal access tokens
2. Generate a new token with `public_repo` scope
3. Add the token to your `.env.local` file

## Features

### ✅ GitHub Integration
- Automatically fetches your public repositories
- Displays project stats (stars, forks, last updated)
- Filters out private and forked repositories
- Real-time updates when you push new code

### ✅ Project Management
- Add custom projects (WordPress, Shopify, etc.)
- AI-powered project suggestions
- Technology stack management
- Featured project highlighting
- Client information tracking

### ✅ Skills Section
- Interactive skill progress bars
- Categorized by technology type
- Years of experience display
- Tools and technologies showcase

### ✅ AI Assistance
- AI-generated project descriptions
- Technology suggestions based on project type
- Smart form pre-filling
- Automated content generation

### ✅ Responsive Design
- Mobile-first approach
- Smooth animations and transitions
- Modern UI with Tailwind CSS
- Optimized for all devices

### ✅ SEO Optimization
- Comprehensive meta tags
- Open Graph support
- Twitter Card integration
- Structured data markup
- Performance optimized

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up environment variables (see above)

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Customization

### Adding Your Information
1. Update `app/layout.jsx` with your personal information
2. Modify the hero section in `app/page.jsx`
3. Update the skills in `components/SkillsSection.jsx`
4. Add your social links in `components/Socials.jsx`

### Styling
- Colors and themes can be modified in `tailwind.config.js`
- Global styles are in `app/globals.css`
- Component-specific styles use Tailwind classes

### Adding New Project Types
1. Update the `projectTypes` array in `components/AIProjectManager.jsx`
2. Add corresponding icons and technologies
3. Update the filtering logic in `components/ProjectsSection.jsx`

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- Netlify: Similar process to Vercel
- AWS: Use AWS Amplify or EC2
- DigitalOcean: Use App Platform or Droplets

## Performance Optimization

- Images are optimized with Next.js Image component
- Code splitting for better loading times
- SWR for efficient data fetching
- Lazy loading for components
- Responsive images and modern formats

## Maintenance

- GitHub projects update automatically
- Custom projects can be managed through the admin interface
- Regular updates to dependencies recommended
- Monitor performance with built-in analytics

## Support

For issues or questions:
1. Check the GitHub repository issues
2. Review the documentation
3. Contact through the portfolio contact form
