'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Github,
  ExternalLink,
  Star,
  GitFork,
  Calendar,
  Code,
  Globe,
  ShoppingCart
} from 'lucide-react';
import PropTypes from 'prop-types';
import useSWR from 'swr';

const fetcher = (url) => fetch(url).then((res) => res.json());

const ProjectCard = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  const getProjectIcon = (type) => {
    switch (type) {
      case 'github':
        return <Github className="w-5 h-5" />;
      case 'wordpress':
        return <Globe className="w-5 h-5" />;
      case 'shopify':
        return <ShoppingCart className="w-5 h-5" />;
      default:
        return <Code className="w-5 h-5" />;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="group"
    >
      <Card 
        className="h-full bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700 hover:border-accent/50 transition-all duration-300"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              {getProjectIcon(project.type || 'github')}
              <CardTitle className="text-lg group-hover:text-accent transition-colors">
                {project.name}
              </CardTitle>
            </div>
            {project.featured && (
              <Badge variant="secondary" className="bg-accent/20 text-accent">
                Featured
              </Badge>
            )}
          </div>
          <CardDescription className="text-gray-400 line-clamp-2">
            {project.description}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-4">
          {/* Technologies */}
          <div className="flex flex-wrap gap-2">
            {project.technologies?.slice(0, 4).map((tech, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
            {project.technologies?.length > 4 && (
              <Badge variant="outline" className="text-xs">
                +{project.technologies.length - 4} more
              </Badge>
            )}
          </div>

          {/* GitHub Stats */}
          {project.isGitHub && (
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4" />
                <span>{project.stars}</span>
              </div>
              <div className="flex items-center gap-1">
                <GitFork className="w-4 h-4" />
                <span>{project.forks}</span>
              </div>
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>{formatDate(project.updatedAt)}</span>
              </div>
            </div>
          )}

          {/* Custom Project Info */}
          {!project.isGitHub && (
            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                <span>Completed {formatDate(project.completedAt)}</span>
              </div>
              {project.client && (
                <div className="text-accent">
                  {project.client}
                </div>
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-2 pt-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1 group-hover:bg-accent group-hover:text-primary transition-colors"
              onClick={() => window.open(project.url, '_blank')}
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              {project.isGitHub ? 'View Code' : 'View Project'}
            </Button>
            {project.homepage && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => window.open(project.homepage, '_blank')}
              >
                <Globe className="w-4 h-4" />
              </Button>
            )}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

ProjectCard.propTypes = {
  project: PropTypes.shape({
    name: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    type: PropTypes.string.isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired,
    url: PropTypes.string,
    homepage: PropTypes.string,
    stars: PropTypes.number,
    forks: PropTypes.number,
    updatedAt: PropTypes.string,
    completedAt: PropTypes.string,
    client: PropTypes.string,
    featured: PropTypes.bool,
    isGitHub: PropTypes.bool
  }).isRequired,
  index: PropTypes.number.isRequired
};

const ProjectsSection = () => {
  const { projectsData, loading } = usePortfolio();
  const [activeTab, setActiveTab] = useState('all');
  
  // Fetch GitHub projects
  const { data: githubData, error: githubError } = useSWR('/api/github/projects', fetcher);
  
  // Fetch custom projects
  const { data: customData, error: customError } = useSWR('/api/projects', fetcher);

  const githubProjects = githubData?.projects || [];
  const customProjects = customData?.projects || [];
  const adminProjects = projectsData || [];
  const allProjects = [...githubProjects, ...customProjects, ...adminProjects];

  const filteredProjects = allProjects.filter(project => {
    if (activeTab === 'all') return true;
    if (activeTab === 'github') return project.isGitHub;
    if (activeTab === 'wordpress') return project.type === 'wordpress';
    if (activeTab === 'shopify') return project.type === 'shopify';
    return true;
  });

  const projectCounts = {
    all: allProjects.length,
    github: githubProjects.length,
    wordpress: customProjects.filter(p => p.type === 'wordpress').length,
    shopify: customProjects.filter(p => p.type === 'shopify').length,
  };

  if (loading) {
    return (
      <section className="py-20" id="projects">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading projects...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20" id="projects">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="h2 mb-4">My Projects</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A showcase of my work including GitHub repositories, WordPress sites, and Shopify stores
          </p>
        </motion.div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-gray-900/50">
            <TabsTrigger value="all" className="data-[state=active]:bg-accent">
              All ({projectCounts.all})
            </TabsTrigger>
            <TabsTrigger value="github" className="data-[state=active]:bg-accent">
              GitHub ({projectCounts.github})
            </TabsTrigger>
            <TabsTrigger value="wordpress" className="data-[state=active]:bg-accent">
              WordPress ({projectCounts.wordpress})
            </TabsTrigger>
            <TabsTrigger value="shopify" className="data-[state=active]:bg-accent">
              Shopify ({projectCounts.shopify})
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-0">
            {githubError || customError ? (
              <div className="text-center py-12">
                <p className="text-red-400 mb-4">Failed to load projects</p>
                <Button onClick={() => window.location.reload()}>
                  Try Again
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map((project, index) => (
                  <ProjectCard key={project.id} project={project} index={index} />
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>

        {filteredProjects.length === 0 && !githubError && !customError && (
          <div className="text-center py-12">
            <p className="text-gray-400">No projects found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default ProjectsSection;
