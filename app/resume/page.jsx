'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Download, 
  MapPin, 
  Award, 
  GraduationCap,
  Briefcase,
  Code,
  Mail,
  Phone,
  Linkedin,
  Github
} from 'lucide-react';
import PropTypes from 'prop-types';

const personalInfo = {
  name: 'Ayoub Oublouch',
  title: 'Full Stack Developer & Actuarial Scientist',
  email: 'ayoub.oublouch@email.com',
  phone: '+1 (555) 123-4567',
  location: 'Morocco',
  linkedin: 'https://linkedin.com/in/ayoub-oublouch',
  github: 'https://github.com/ayouboublouch'
};

const experience = [
  {
    title: 'Senior Full Stack Developer',
    company: 'Tech Solutions Inc.',
    period: '2022 - Present',
    location: 'Remote',
    description: 'Leading development of AI-powered web applications and providing actuarial consulting services',
    achievements: [
      'Developed 15+ web applications using React, Next.js, and Node.js',
      'Implemented machine learning models for risk assessment',
      'Led a team of 5 developers in agile environment',
      'Reduced application load time by 40% through optimization'
    ],
    technologies: ['React', 'Next.js', 'Python', 'Machine Learning', 'AWS']
  },
  {
    title: 'Actuarial Analyst',
    company: 'Insurance Partners Ltd.',
    period: '2021 - 2022',
    location: 'Casablanca, Morocco',
    description: 'Conducted risk analysis and financial modeling for insurance products',
    achievements: [
      'Developed risk assessment models for life insurance products',
      'Created statistical models for claim prediction',
      'Collaborated with underwriting team on pricing strategies',
      'Presented findings to senior management and stakeholders'
    ],
    technologies: ['R', 'Python', 'SQL', 'Excel', 'Statistical Analysis']
  },
  {
    title: 'Web Developer',
    company: 'Digital Agency Pro',
    period: '2020 - 2021',
    location: 'Remote',
    description: 'Developed custom websites and e-commerce solutions for clients',
    achievements: [
      'Built 20+ responsive websites for various industries',
      'Integrated payment gateways and third-party APIs',
      'Optimized websites for SEO and performance',
      'Maintained 98% client satisfaction rate'
    ],
    technologies: ['WordPress', 'Shopify', 'JavaScript', 'PHP', 'MySQL']
  }
];

const education = [
  {
    degree: 'Master of Science in Actuarial Science',
    institution: 'University of Casablanca',
    period: '2019 - 2021',
    gpa: '3.8/4.0',
    relevant_courses: ['Probability Theory', 'Statistical Modeling', 'Risk Management', 'Financial Mathematics']
  },
  {
    degree: 'Bachelor of Science in Mathematics',
    institution: 'University of Casablanca',
    period: '2015 - 2019',
    gpa: '3.6/4.0',
    relevant_courses: ['Calculus', 'Linear Algebra', 'Statistics', 'Discrete Mathematics']
  }
];

const certifications = [
  {
    name: 'AWS Certified Solutions Architect',
    issuer: 'Amazon Web Services',
    date: '2023',
    credential_id: 'AWS-SAA-123456'
  },
  {
    name: 'Certified Actuarial Analyst (CAA)',
    issuer: 'Institute and Faculty of Actuaries',
    date: '2022',
    credential_id: 'CAA-789012'
  },
  {
    name: 'Google Data Analytics Professional Certificate',
    issuer: 'Google',
    date: '2021',
    credential_id: 'GDA-345678'
  }
];

const skills = {
  'Programming Languages': ['JavaScript', 'TypeScript', 'Python', 'R', 'PHP', 'SQL'],
  'Web Technologies': ['React', 'Next.js', 'Node.js', 'Express.js', 'HTML5', 'CSS3', 'Tailwind CSS'],
  'AI/ML': ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Pandas', 'NumPy', 'Jupyter Notebook'],
  'Actuarial Tools': ['R Studio', 'Excel', 'VBA', 'SAS', 'Prophet', 'ResQ'],
  'Cloud & DevOps': ['AWS', 'Docker', 'Git', 'CI/CD', 'Linux', 'Vercel'],
  'Databases': ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis']
};

const ExperienceCard = ({ experience, index }) => {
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
      <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700 hover:border-accent/50 transition-all duration-300">
        <CardHeader>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
            <div>
              <CardTitle className="text-xl text-accent">{experience.title}</CardTitle>
              <CardDescription className="text-lg font-semibold">{experience.company}</CardDescription>
            </div>
            <div className="flex flex-col md:items-end gap-1">
              <span className="text-sm text-gray-400">{experience.period}</span>
              <span className="text-sm text-gray-500 flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {experience.location}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-gray-300">{experience.description}</p>
    <div>
            <h4 className="font-semibold text-accent mb-2">Key Achievements:</h4>
            <ul className="space-y-1">
              {experience.achievements.map((achievement, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-gray-300">
                  <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                  {achievement}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-2">
            {experience.technologies.map((tech, idx) => (
              <Badge key={idx} variant="outline" className="text-xs">
                {tech}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

ExperienceCard.propTypes = {
  experience: PropTypes.shape({
    title: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    period: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    achievements: PropTypes.arrayOf(PropTypes.string).isRequired,
    technologies: PropTypes.arrayOf(PropTypes.string).isRequired
  }).isRequired,
  index: PropTypes.number.isRequired
};

const SkillsSection = ({ title, skills }) => (
  <div className="space-y-3">
    <h4 className="font-semibold text-accent">{title}</h4>
    <div className="flex flex-wrap gap-2">
      {skills.map((skill, idx) => (
        <Badge key={idx} variant="outline" className="text-sm">
          {skill}
        </Badge>
      ))}
    </div>
  </div>
);

SkillsSection.propTypes = {
  title: PropTypes.string.isRequired,
  skills: PropTypes.arrayOf(PropTypes.string).isRequired
};

const Resume = () => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const handleDownload = () => {
    // In a real implementation, this would download the actual resume PDF
    const link = document.createElement('a');
    link.href = '/resume/Ayoub_Oublouch_Resume.pdf';
    link.download = 'Ayoub_Oublouch_Resume.pdf';
    link.click();
  };

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="h1 mb-4">Resume</h1>
          <p className="text-xl text-gray-400 mb-8">
            Professional experience in web development, AI/ML, and actuarial science
          </p>
          <Button 
            onClick={handleDownload}
            className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70"
          >
            <Download className="w-5 h-5 mr-2" />
            Download Resume
          </Button>
        </motion.div>

        {/* Personal Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <Card className="bg-gradient-to-r from-accent/10 to-accent/5 border-accent/20">
            <CardContent className="p-8">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-accent mb-2">{personalInfo.name}</h2>
                <p className="text-xl text-gray-300 mb-6">{personalInfo.title}</p>
                <div className="flex flex-wrap justify-center gap-6 text-gray-400">
                  <div className="flex items-center gap-2">
                    <Mail className="w-5 h-5" />
                    <a href={`mailto:${personalInfo.email}`} className="hover:text-accent transition-colors">
                      {personalInfo.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="w-5 h-5" />
                    <a href={`tel:${personalInfo.phone}`} className="hover:text-accent transition-colors">
                      {personalInfo.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    {personalInfo.location}
                  </div>
                </div>
                <div className="flex justify-center gap-4 mt-6">
                  <a 
                    href={personalInfo.linkedin} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-accent/20 rounded-lg hover:bg-accent/30 transition-colors"
                  >
                    <Linkedin className="w-6 h-6" />
                  </a>
                  <a 
                    href={personalInfo.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-2 bg-accent/20 rounded-lg hover:bg-accent/30 transition-colors"
                  >
                    <Github className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Experience */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="h2 mb-8 flex items-center gap-3">
            <Briefcase className="w-8 h-8 text-accent" />
            Professional Experience
          </h2>
          <div className="space-y-6">
            {experience.map((exp, index) => (
              <ExperienceCard key={exp.title} experience={exp} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Education */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="h2 mb-8 flex items-center gap-3">
            <GraduationCap className="w-8 h-8 text-accent" />
            Education
          </h2>
          <div className="space-y-6">
            {education.map((edu, index) => (
              <Card key={edu.degree} className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-accent">{edu.degree}</h3>
                      <p className="text-lg text-gray-300">{edu.institution}</p>
                    </div>
                    <div className="flex flex-col md:items-end gap-1">
                      <span className="text-gray-400">{edu.period}</span>
                      <span className="text-sm text-gray-500">GPA: {edu.gpa}</span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-accent mb-2">Relevant Coursework:</h4>
                    <div className="flex flex-wrap gap-2">
                      {edu.relevant_courses.map((course, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {course}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="h2 mb-8 flex items-center gap-3">
            <Award className="w-8 h-8 text-accent" />
            Certifications
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <Card key={cert.name} className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700 hover:border-accent/50 transition-all duration-300">
                <CardContent className="p-6 text-center">
                  <h3 className="text-lg font-semibold text-accent mb-2">{cert.name}</h3>
                  <p className="text-gray-400 mb-2">{cert.issuer}</p>
                  <p className="text-sm text-gray-500 mb-2">{cert.date}</p>
                  <Badge variant="outline" className="text-xs">
                    {cert.credential_id}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.div>

        {/* Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="h2 mb-8 flex items-center gap-3">
            <Code className="w-8 h-8 text-accent" />
            Technical Skills
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(skills).map(([category, skillList]) => (
              <SkillsSection key={category} title={category} skills={skillList} />
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center bg-gradient-to-r from-accent/10 to-accent/5 rounded-2xl p-8"
        >
          <h2 className="h2 mb-4">Let&apos;s Work Together</h2>
          <p className="text-xl text-gray-400 mb-6">
            Ready to discuss your next project? I&apos;d love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="px-8 py-4 bg-gradient-to-r from-accent to-accent/80 text-primary font-semibold rounded-lg hover:from-accent/90 hover:to-accent/70 transition-all duration-300"
            >
              Get In Touch
            </a>
            <Button 
              onClick={handleDownload}
              variant="outline"
              className="px-8 py-4 border-accent text-accent hover:bg-accent hover:text-primary"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Resume
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Resume;
