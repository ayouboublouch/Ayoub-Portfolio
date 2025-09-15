'use client';

import { motion } from 'framer-motion';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Linkedin, 
  Github, 
  Twitter, 
  Instagram,
  MessageSquare,
  ArrowUp,
  Heart
} from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  const footerLinks = {
    'Services': [
      { name: 'Web Development', href: '/services#web-development' },
      { name: 'AI & Machine Learning', href: '/services#ai-ml' },
      { name: 'Actuarial Consulting', href: '/services#actuarial' },
      { name: 'Data Analytics', href: '/services#data-analytics' }
    ],
    'Portfolio': [
      { name: 'My Work', href: '/work' },
      { name: 'Resume', href: '/resume' },
      { name: 'Skills', href: '/#skills' },
      { name: 'Projects', href: '/#projects' }
    ],
    'Contact': [
      { name: 'Get In Touch', href: '/contact' },
      { name: 'WhatsApp Chat', href: 'https://wa.me/15551234567' },
      { name: 'Email Me', href: 'mailto:ayoub.oublouch@email.com' },
      { name: 'Call Me', href: 'tel:+15551234567' }
    ]
  };

  const socialLinks = [
    {
      name: 'LinkedIn',
      icon: <Linkedin className="w-5 h-5" />,
      url: 'https://linkedin.com/in/ayoub-oublouch',
      color: 'hover:text-blue-500'
    },
    {
      name: 'GitHub',
      icon: <Github className="w-5 h-5" />,
      url: 'https://github.com/ayouboublouch',
      color: 'hover:text-gray-300'
    },
    {
      name: 'Twitter',
      icon: <Twitter className="w-5 h-5" />,
      url: 'https://twitter.com/ayoub_dev',
      color: 'hover:text-blue-400'
    },
    {
      name: 'Instagram',
      icon: <Instagram className="w-5 h-5" />,
      url: 'https://instagram.com/ayoub._.oh',
      color: 'hover:text-pink-500'
    }
  ];

  return (
    <footer className="bg-gradient-to-t from-gray-900 to-gray-800 border-t border-gray-700">
      <div className="container mx-auto px-4 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h3 className="text-2xl font-bold text-accent mb-4">Ayoub Oublouch</h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Full Stack Developer & Actuarial Scientist creating innovative solutions 
                that combine cutting-edge technology with data-driven insights.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-400">
                  <Mail className="w-4 h-4" />
                  <a href="mailto:ayoub.oublouch@email.com" className="hover:text-accent transition-colors">
                    ayoub.oublouch@email.com
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <Phone className="w-4 h-4" />
                  <a href="tel:+15551234567" className="hover:text-accent transition-colors">
                    +1 (555) 123-4567
                  </a>
                </div>
                <div className="flex items-center gap-3 text-gray-400">
                  <MapPin className="w-4 h-4" />
                  <span>Morocco</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Links Sections */}
          {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: (categoryIndex + 1) * 0.1 }}
              viewport={{ once: true }}
            >
              <h4 className="text-lg font-semibold text-accent mb-4">{category}</h4>
              <ul className="space-y-3">
                {links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href={link.href}
                      className="text-gray-400 hover:text-accent transition-colors duration-300 flex items-center gap-2"
                      target={link.href.startsWith('http') ? '_blank' : '_self'}
                      rel={link.href.startsWith('http') ? 'noopener noreferrer' : ''}
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col lg:flex-row justify-between items-center gap-6">
            {/* Copyright */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center lg:text-left"
            >
              <p className="text-gray-400 flex items-center gap-2">
                © {currentYear} Ayoub Oublouch. Made with 
                <Heart className="w-4 h-4 text-red-500" />
                and modern web technologies.
              </p>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <span className="text-gray-400 mr-2">Follow me:</span>
              {socialLinks.map((social, index) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 bg-gray-800/50 rounded-lg hover:bg-accent/20 transition-all duration-300 ${social.color}`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </motion.div>

            {/* Back to Top Button */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              onClick={scrollToTop}
              className="p-3 bg-accent/20 hover:bg-accent/30 rounded-lg transition-all duration-300 group"
              aria-label="Back to top"
            >
              <ArrowUp className="w-5 h-5 group-hover:translate-y-[-2px] transition-transform duration-300" />
            </motion.button>
          </div>
        </div>

        {/* WhatsApp Quick Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <a
            href="https://wa.me/15551234567?text=Hi%20Ayoub,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105"
          >
            <MessageSquare className="w-5 h-5" />
            Quick WhatsApp Chat
          </a>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
