'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { usePortfolio } from '@/contexts/PortfolioContext';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import {
  Code,
  Database,
  Cloud,
  Cpu,
  Globe,
  Zap,
  Shield,
  GitBranch
} from 'lucide-react';
import PropTypes from 'prop-types';

const skillCategories = [
  {
    title: 'Frontend Development',
    icon: <Code className="w-8 h-8" />,
    color: 'from-blue-500 to-cyan-500',
    skills: [
      { name: 'React/Next.js', level: 95, years: '3+ years' },
      { name: 'JavaScript/TypeScript', level: 90, years: '4+ years' },
      { name: 'HTML5/CSS3', level: 95, years: '5+ years' },
      { name: 'Tailwind CSS', level: 88, years: '2+ years' },
      { name: 'Vue.js', level: 75, years: '1+ years' },
      { name: 'SASS/SCSS', level: 85, years: '3+ years' }
    ]
  },
  {
    title: 'Backend Development',
    icon: <Database className="w-8 h-8" />,
    color: 'from-green-500 to-emerald-500',
    skills: [
      { name: 'Node.js', level: 85, years: '2+ years' },
      { name: 'Python/Django', level: 80, years: '2+ years' },
      { name: 'PHP/Laravel', level: 75, years: '1+ years' },
      { name: 'RESTful APIs', level: 90, years: '3+ years' },
      { name: 'GraphQL', level: 70, years: '1+ years' },
      { name: 'Express.js', level: 85, years: '2+ years' }
    ]
  },
  {
    title: 'AI & Machine Learning',
    icon: <Cpu className="w-8 h-8" />,
    color: 'from-purple-500 to-pink-500',
    skills: [
      { name: 'Python', level: 95, years: '4+ years' },
      { name: 'Machine Learning', level: 90, years: '3+ years' },
      { name: 'Large Language Models (LLMs)', level: 85, years: '2+ years' },
      { name: 'AI Engineering', level: 88, years: '2+ years' },
      { name: 'TensorFlow/PyTorch', level: 80, years: '2+ years' },
      { name: 'Natural Language Processing', level: 75, years: '1+ years' }
    ]
  },
  {
    title: 'Actuarial Science',
    icon: <Shield className="w-8 h-8" />,
    color: 'from-orange-500 to-red-500',
    skills: [
      { name: 'Statistics', level: 95, years: '5+ years' },
      { name: 'Probability Theory', level: 90, years: '4+ years' },
      { name: 'Risk Assessment', level: 85, years: '3+ years' },
      { name: 'Financial Modeling', level: 80, years: '2+ years' },
      { name: 'Data Analysis', level: 92, years: '4+ years' },
      { name: 'R Programming', level: 75, years: '2+ years' }
    ]
  },
  {
    title: 'Cloud & DevOps',
    icon: <Cloud className="w-8 h-8" />,
    color: 'from-cyan-500 to-blue-500',
    skills: [
      { name: 'AWS', level: 75, years: '1+ years' },
      { name: 'Docker', level: 80, years: '2+ years' },
      { name: 'Vercel/Netlify', level: 90, years: '2+ years' },
      { name: 'CI/CD', level: 75, years: '1+ years' },
      { name: 'Linux/Ubuntu', level: 70, years: '1+ years' }
    ]
  },
  {
    title: 'Specialized Platforms',
    icon: <Globe className="w-8 h-8" />,
    color: 'from-indigo-500 to-purple-500',
    skills: [
      { name: 'WordPress', level: 90, years: '3+ years' },
      { name: 'Shopify', level: 85, years: '2+ years' },
      { name: 'WooCommerce', level: 80, years: '2+ years' },
      { name: 'Headless CMS', level: 75, years: '1+ years' }
    ]
  }
];

const toolsAndTechnologies = [
  { name: 'Git/GitHub', icon: <GitBranch className="w-5 h-5" />, category: 'Version Control' },
  { name: 'VS Code', icon: <Code className="w-5 h-5" />, category: 'IDE' },
  { name: 'Jupyter Notebook', icon: <Cpu className="w-5 h-5" />, category: 'Data Science' },
  { name: 'Postman', icon: <Zap className="w-5 h-5" />, category: 'API Testing' },
  { name: 'Chrome DevTools', icon: <Cpu className="w-5 h-5" />, category: 'Debugging' },
  { name: 'Jest/Testing', icon: <Shield className="w-5 h-5" />, category: 'Testing' },
  { name: 'TensorFlow', icon: <Cpu className="w-5 h-5" />, category: 'AI/ML' },
  { name: 'PyTorch', icon: <Cpu className="w-5 h-5" />, category: 'AI/ML' },
  { name: 'Pandas/NumPy', icon: <Database className="w-5 h-5" />, category: 'Data Analysis' },
  { name: 'R Studio', icon: <Database className="w-5 h-5" />, category: 'Statistics' }
];

const SkillCard = ({ category, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card className="h-full bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700 hover:border-accent/50 transition-all duration-300 group">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-3 rounded-lg bg-gradient-to-r ${category.color}`}>
              {category.icon}
            </div>
            <h3 className="text-xl font-semibold group-hover:text-accent transition-colors">
              {category.title}
            </h3>
          </div>
          
          <div className="space-y-4">
            {category.skills.map((skill, skillIndex) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.4, delay: (index * 0.1) + (skillIndex * 0.05) }}
                className="space-y-2"
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium">{skill.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400">{skill.years}</span>
                    <Badge variant="outline" className="text-xs">
                      {skill.level}%
                    </Badge>
                  </div>
                </div>
                <Progress 
                  value={skill.level} 
                  className="h-2 bg-gray-700"
                />
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

SkillCard.propTypes = {
  category: PropTypes.shape({
    title: PropTypes.string.isRequired,
    icon: PropTypes.element.isRequired,
    color: PropTypes.string.isRequired,
    skills: PropTypes.arrayOf(PropTypes.shape({
      name: PropTypes.string.isRequired,
      level: PropTypes.number.isRequired,
      years: PropTypes.string.isRequired
    })).isRequired
  }).isRequired,
  index: PropTypes.number.isRequired
};

const SkillsSection = () => {
  const { skillsData, loading } = usePortfolio();
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  if (loading) {
    return (
      <section className="py-20 bg-gradient-to-b from-gray-900/20 to-transparent" id="skills">
        <div className="container mx-auto px-4 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading skills...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 bg-gradient-to-b from-gray-900/20 to-transparent" id="skills">
      <div className="container mx-auto px-4">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="h2 mb-4">Skills & Expertise</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills, tools, and years of experience
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((category, index) => {
            const categorySkills = skillsData[category.title] || category.skills;
            return (
              <SkillCard 
                key={category.title} 
                category={{...category, skills: categorySkills}} 
                index={index} 
              />
            );
          })}
        </div>

        {/* Tools & Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <h3 className="h3 mb-8">Tools & Technologies</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {toolsAndTechnologies.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.3, delay: 0.4 + (index * 0.05) }}
                whileHover={{ scale: 1.05 }}
                className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 rounded-full border border-gray-700 hover:border-accent/50 transition-colors"
              >
                {tool.icon}
                <span className="text-sm">{tool.name}</span>
                <Badge variant="outline" className="text-xs">
                  {tool.category}
                </Badge>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SkillsSection;
