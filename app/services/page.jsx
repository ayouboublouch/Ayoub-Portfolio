'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Code, 
  Shield, 
  Globe, 
  Zap,
  BarChart3,
  Brain,
  Calculator,
  Target,
  TrendingUp
} from 'lucide-react';
import PropTypes from 'prop-types';

const services = [
  {
    title: 'Web Development',
    icon: <Code className="w-12 h-12" />,
    color: 'from-blue-500 to-cyan-500',
    description: 'Full-stack web applications using modern technologies like React, Next.js, and Node.js',
    features: [
      'Responsive Design',
      'Performance Optimization',
      'SEO Implementation',
      'Cross-browser Compatibility'
    ],
    price: 'Starting at $2,500'
  },
  {
    title: 'AI & Machine Learning',
    icon: <Brain className="w-12 h-12" />,
    color: 'from-purple-500 to-pink-500',
    description: 'Custom AI solutions including machine learning models, LLMs, and intelligent automation',
    features: [
      'Custom ML Models',
      'LLM Integration',
      'Data Analysis',
      'AI Chatbots'
    ],
    price: 'Starting at $5,000'
  },
  {
    title: 'Actuarial Consulting',
    icon: <Calculator className="w-12 h-12" />,
    color: 'from-orange-500 to-red-500',
    description: 'Risk assessment, financial modeling, and statistical analysis for insurance and finance',
    features: [
      'Risk Assessment',
      'Financial Modeling',
      'Statistical Analysis',
      'Regulatory Compliance'
    ],
    price: 'Starting at $3,500'
  },
  {
    title: 'Data Analytics',
    icon: <BarChart3 className="w-12 h-12" />,
    color: 'from-green-500 to-emerald-500',
    description: 'Comprehensive data analysis and visualization solutions for business intelligence',
    features: [
      'Data Visualization',
      'Predictive Analytics',
      'Business Intelligence',
      'Dashboard Development'
    ],
    price: 'Starting at $2,000'
  },
  {
    title: 'E-commerce Solutions',
    icon: <Globe className="w-12 h-12" />,
    color: 'from-indigo-500 to-purple-500',
    description: 'Custom e-commerce platforms using WordPress, Shopify, and custom development',
    features: [
      'WordPress/WooCommerce',
      'Shopify Development',
      'Payment Integration',
      'Inventory Management'
    ],
    price: 'Starting at $1,800'
  },
  {
    title: 'API Development',
    icon: <Zap className="w-12 h-12" />,
    color: 'from-yellow-500 to-orange-500',
    description: 'RESTful and GraphQL APIs for seamless integration between systems',
    features: [
      'RESTful APIs',
      'GraphQL APIs',
      'API Documentation',
      'Third-party Integrations'
    ],
    price: 'Starting at $1,500'
  }
];

const processSteps = [
  {
    step: '01',
    title: 'Discovery & Planning',
    description: 'Understanding your requirements and creating a detailed project roadmap',
    icon: <Target className="w-8 h-8" />
  },
  {
    step: '02',
    title: 'Design & Development',
    description: 'Creating wireframes, prototypes, and developing the solution',
    icon: <Code className="w-8 h-8" />
  },
  {
    step: '03',
    title: 'Testing & Quality Assurance',
    description: 'Thorough testing to ensure functionality and performance',
    icon: <Shield className="w-8 h-8" />
  },
  {
    step: '04',
    title: 'Deployment & Support',
    description: 'Launching your project and providing ongoing maintenance',
    icon: <TrendingUp className="w-8 h-8" />
  }
];

const ServiceCard = ({ service, index }) => {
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
        <CardHeader className="text-center pb-4">
          <div className={`mx-auto p-4 rounded-full bg-gradient-to-r ${service.color} mb-4 group-hover:scale-110 transition-transform duration-300`}>
            {service.icon}
          </div>
          <CardTitle className="text-2xl group-hover:text-accent transition-colors">
            {service.title}
          </CardTitle>
          <CardDescription className="text-gray-400 text-lg">
            {service.description}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-3">
            <h4 className="font-semibold text-accent">Key Features:</h4>
            <ul className="space-y-2">
              {service.features.map((feature, idx) => (
                <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="pt-4 border-t border-gray-700">
            <Badge variant="outline" className="text-accent border-accent">
              {service.price}
            </Badge>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

ServiceCard.propTypes = {
  service: PropTypes.shape({
    title: PropTypes.string.isRequired,
    icon: PropTypes.element.isRequired,
    color: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    features: PropTypes.arrayOf(PropTypes.string).isRequired,
    price: PropTypes.string.isRequired
  }).isRequired,
  index: PropTypes.number.isRequired
};

const ProcessStep = ({ step, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="flex items-center gap-6"
    >
      <div className="flex-shrink-0">
        <div className="w-16 h-16 bg-gradient-to-r from-accent to-accent/80 rounded-full flex items-center justify-center text-2xl font-bold text-primary">
          {step.step}
        </div>
      </div>
      <div className="flex-1">
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-accent/20 rounded-lg">
            {step.icon}
          </div>
          <h3 className="text-xl font-semibold">{step.title}</h3>
        </div>
        <p className="text-gray-400">{step.description}</p>
      </div>
    </motion.div>
  );
};

ProcessStep.propTypes = {
  step: PropTypes.shape({
    step: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    icon: PropTypes.element.isRequired
  }).isRequired,
  index: PropTypes.number.isRequired
};

const Services = () => {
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
          <h1 className="h1 mb-6">My Services</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Comprehensive solutions combining web development, AI/ML expertise, and actuarial science 
            to deliver innovative and data-driven solutions for your business needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* Process Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-gray-900/30 to-gray-800/30 rounded-2xl p-8 mb-20"
        >
          <div className="text-center mb-12">
            <h2 className="h2 mb-4">My Process</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              A structured approach to delivering exceptional results for every project
            </p>
          </div>
          <div className="space-y-8">
            {processSteps.map((step, index) => (
              <ProcessStep key={step.step} step={step} index={index} />
            ))}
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
          <h2 className="h2 mb-6">Ready to Start Your Project?</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Let&apos;s discuss how I can help bring your vision to life with cutting-edge technology and expert insights.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-accent to-accent/80 text-primary font-semibold rounded-lg hover:from-accent/90 hover:to-accent/70 transition-all duration-300"
            >
              Get Started
            </a>
            <a 
              href="/resume" 
              className="px-8 py-4 border border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-primary transition-all duration-300"
            >
              View Resume
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Services;