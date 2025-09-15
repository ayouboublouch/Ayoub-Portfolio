'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  ExternalLink, 
  Github, 
  Code,
  Brain,
  Calculator,
  BarChart3,
  Globe,
  Eye,
  ArrowRight
} from 'lucide-react';
import PropTypes from 'prop-types';

const featuredProjects = [
  {
    title: 'AI-Powered Risk Assessment Platform',
    category: 'AI/ML & Actuarial',
    description: 'A comprehensive platform that combines machine learning algorithms with actuarial science to assess and predict insurance risks in real-time.',
    image: '/images/projects/ai-risk-platform.jpg',
    technologies: ['Python', 'TensorFlow', 'React', 'Node.js', 'PostgreSQL', 'Docker'],
    features: [
      'Real-time risk scoring',
      'Machine learning model integration',
      'Statistical analysis dashboard',
      'Automated report generation'
    ],
    github: 'https://github.com/ayouboublouch/ai-risk-platform',
    live: 'https://ai-risk-platform.demo.com',
    status: 'Completed',
    year: '2024',
    client: 'Insurance Partners Ltd.',
    impact: 'Reduced risk assessment time by 60% and improved accuracy by 25%'
  },
  {
    title: 'E-commerce Analytics Dashboard',
    category: 'Web Development & Data Analytics',
    description: 'A comprehensive analytics dashboard for e-commerce businesses with real-time data visualization and predictive analytics.',
    image: '/images/projects/ecommerce-dashboard.jpg',
    technologies: ['Next.js', 'TypeScript', 'D3.js', 'Python', 'FastAPI', 'MongoDB'],
    features: [
      'Real-time sales analytics',
      'Customer behavior insights',
      'Predictive sales forecasting',
      'Custom report builder'
    ],
    github: 'https://github.com/ayouboublouch/ecommerce-dashboard',
    live: 'https://ecommerce-dashboard.demo.com',
    status: 'Completed',
    year: '2024',
    client: 'Retail Solutions Inc.',
    impact: 'Increased client revenue by 35% through data-driven insights'
  },
  {
    title: 'Statistical Modeling API',
    category: 'Actuarial Science & Backend',
    description: 'A RESTful API service providing statistical modeling capabilities for actuarial calculations and risk assessments.',
    image: '/images/projects/stats-api.jpg',
    technologies: ['Python', 'FastAPI', 'Pandas', 'NumPy', 'Scikit-learn', 'AWS'],
    features: [
      'Actuarial calculation endpoints',
      'Statistical model training',
      'Risk assessment algorithms',
      'Comprehensive API documentation'
    ],
    github: 'https://github.com/ayouboublouch/stats-api',
    live: 'https://stats-api.demo.com/docs',
    status: 'Completed',
    year: '2023',
    client: 'Financial Services Co.',
    impact: 'Served 1M+ API requests with 99.9% uptime'
  }
];

const projectCategories = [
  {
    name: 'All Projects',
    count: 12,
    icon: <Code className="w-5 h-5" />
  },
  {
    name: 'AI/ML',
    count: 4,
    icon: <Brain className="w-5 h-5" />
  },
  {
    name: 'Actuarial',
    count: 3,
    icon: <Calculator className="w-5 h-5" />
  },
  {
    name: 'Web Development',
    count: 5,
    icon: <Globe className="w-5 h-5" />
  }
];

const ProjectCard = ({ project, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const getCategoryIcon = (category) => {
    if (category.includes('AI/ML')) return <Brain className="w-5 h-5" />;
    if (category.includes('Actuarial')) return <Calculator className="w-5 h-5" />;
    if (category.includes('Web Development')) return <Globe className="w-5 h-5" />;
    if (category.includes('Data Analytics')) return <BarChart3 className="w-5 h-5" />;
    return <Code className="w-5 h-5" />;
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
    >
      <Card className="h-full bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700 hover:border-accent/50 transition-all duration-300 overflow-hidden">
        {/* Project Image */}
        <div className="relative h-48 bg-gradient-to-br from-accent/20 to-accent/5 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute top-4 left-4 flex items-center gap-2">
            <Badge variant="secondary" className="bg-accent/20 text-accent border-accent/30">
              {project.status}
            </Badge>
            <Badge variant="outline" className="text-xs">
              {project.year}
            </Badge>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 text-white">
              {getCategoryIcon(project.category)}
              <span className="text-sm font-medium">{project.category}</span>
            </div>
          </div>
        </div>

        <CardHeader className="pb-3">
          <CardTitle className="text-xl group-hover:text-accent transition-colors line-clamp-1">
            {project.title}
          </CardTitle>
          <CardDescription className="text-gray-400 line-clamp-2">
            {project.description}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Key Features */}
          <div>
            <h4 className="font-semibold text-accent mb-2 text-sm">Key Features:</h4>
            <ul className="space-y-1">
              {project.features.slice(0, 3).map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-xs text-gray-300">
                  <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="font-semibold text-accent mb-2 text-sm">Technologies:</h4>
            <div className="flex flex-wrap gap-1">
              {project.technologies.slice(0, 4).map((tech, idx) => (
                <Badge key={idx} variant="outline" className="text-xs">
                  {tech}
                </Badge>
              ))}
              {project.technologies.length > 4 && (
                <Badge variant="outline" className="text-xs">
                  +{project.technologies.length - 4}
                </Badge>
              )}
            </div>
          </div>

          {/* Impact */}
          {project.impact && (
            <div className="p-3 bg-accent/10 rounded-lg">
              <p className="text-xs text-accent font-medium">Impact: {project.impact}</p>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 group-hover:bg-accent group-hover:text-primary transition-colors"
              onClick={() => window.open(project.live, '_blank')}
            >
              <Eye className="w-4 h-4 mr-2" />
              View Live
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(project.github, '_blank')}
            >
              <Github className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => window.open(project.github, '_blank')}
            >
              <ExternalLink className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    title: PropTypes.string.isRequired,
    category: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    features: PropTypes.arrayOf(PropTypes.string).isRequired,
    url: PropTypes.string.isRequired,
    github: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    year: PropTypes.string.isRequired,
    client: PropTypes.string,
    impact: PropTypes.string
  }).isRequired,
  index: PropTypes.number.isRequired
};

const Work = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="h1 mb-6">My Work</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            A showcase of my professional projects combining web development, AI/ML expertise, 
            and actuarial science to deliver innovative solutions.
          </p>
        </motion.div>

        {/* Project Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-4 mb-12"
        >
          {projectCategories.map((category, index) => (
            <Button
              key={category.name}
              variant="outline"
              className="flex items-center gap-2 hover:bg-accent hover:text-primary transition-colors"
            >
              {category.icon}
              {category.name} ({category.count})
            </Button>
          ))}
        </motion.div>

        {/* Featured Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="h2 mb-8 text-center">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </motion.div>

        {/* GitHub Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900/30 to-gray-800/30 rounded-2xl p-8 mb-16"
        >
          <h2 className="h2 mb-8 text-center">GitHub Activity</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">6</div>
              <div className="text-gray-400">Public Repositories</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">1</div>
              <div className="text-gray-400">Stars Received</div>
            </div>
            <div className="space-y-2">
              <div className="text-4xl font-bold text-accent">2</div>
              <div className="text-gray-400">Followers</div>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-12"
        >
          <h2 className="h2 mb-6">Interested in Working Together?</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            I&apos;m always excited to take on new challenges and create innovative solutions. 
            Let&apos;s discuss how we can bring your ideas to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-accent to-accent/80 text-primary font-semibold rounded-lg hover:from-accent/90 hover:to-accent/70 transition-all duration-300 flex items-center gap-2"
            >
              Start a Project
              <ArrowRight className="w-5 h-5" />
            </a>
            <a 
              href="https://github.com/ayouboublouch" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-primary transition-all duration-300 flex items-center gap-2"
            >
              <Github className="w-5 h-5" />
              View GitHub
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Work;
