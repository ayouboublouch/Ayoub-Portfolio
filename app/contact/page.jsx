'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock, 
  Send,
  Linkedin,
  Github,
  Twitter,
  Instagram,
  MessageSquare,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import PropTypes from 'prop-types';

const contactInfo = [
  {
    icon: <Mail className="w-6 h-6" />,
    title: 'Email',
    value: 'ayoub.oublouch@email.com',
    link: 'mailto:ayoub.oublouch@email.com',
    description: 'Send me an email anytime'
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: 'Phone',
    value: '+1 (555) 123-4567',
    link: 'tel:+15551234567',
    description: 'Call me for urgent matters'
  },
  {
    icon: <MapPin className="w-6 h-6" />,
    title: 'Location',
    value: 'Morocco',
    link: '#',
    description: 'Available for remote work'
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: 'Response Time',
    value: 'Within 24 hours',
    link: '#',
    description: 'I typically respond quickly'
  }
];

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: <Linkedin className="w-6 h-6" />,
    url: 'https://linkedin.com/in/ayoub-oublouch',
    color: 'hover:text-blue-500'
  },
  {
    name: 'GitHub',
    icon: <Github className="w-6 h-6" />,
    url: 'https://github.com/ayouboublouch',
    color: 'hover:text-gray-300'
  },
  {
    name: 'Twitter',
    icon: <Twitter className="w-6 h-6" />,
    url: 'https://twitter.com/ayoub_dev',
    color: 'hover:text-blue-400'
  },
  {
    name: 'Instagram',
    icon: <Instagram className="w-6 h-6" />,
    url: 'https://instagram.com/ayoub._.oh',
    color: 'hover:text-pink-500'
  }
];

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700">
      <CardHeader>
        <CardTitle className="text-2xl text-accent">Send me a message</CardTitle>
        <CardDescription>
          Have a project in mind or want to discuss opportunities? I&apos;d love to hear from you.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Name *</Label>
              <Input
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
                required
                className="bg-gray-800/50 border-gray-600 focus:border-accent"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email *</Label>
              <Input
                id="email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="your.email@example.com"
                required
                className="bg-gray-800/50 border-gray-600 focus:border-accent"
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="subject">Subject *</Label>
            <Input
              id="subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="What's this about?"
              required
              className="bg-gray-800/50 border-gray-600 focus:border-accent"
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <Textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell me about your project or how I can help..."
              rows={6}
              required
              className="bg-gray-800/50 border-gray-600 focus:border-accent"
            />
          </div>

          {submitStatus === 'success' && (
            <div className="flex items-center gap-2 text-green-400">
              <CheckCircle className="w-5 h-5" />
              <span>Message sent successfully! I&apos;ll get back to you soon.</span>
            </div>
          )}

          {submitStatus === 'error' && (
            <div className="flex items-center gap-2 text-red-400">
              <AlertCircle className="w-5 h-5" />
              <span>Something went wrong. Please try again.</span>
            </div>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 disabled:opacity-50"
          >
            {isSubmitting ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

ContactForm.propTypes = {
  // No props needed for ContactForm
};

const ContactInfoCard = ({ info, index }) => {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700 hover:border-accent/50 transition-all duration-300 group">
        <CardContent className="p-6 text-center">
          <div className="mx-auto w-12 h-12 bg-gradient-to-r from-accent to-accent/80 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
            {info.icon}
          </div>
          <h3 className="text-lg font-semibold text-accent mb-2">{info.title}</h3>
          <a 
            href={info.link}
            className="text-gray-300 hover:text-accent transition-colors block mb-2"
          >
            {info.value}
          </a>
          <p className="text-sm text-gray-400">{info.description}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
};

ContactInfoCard.propTypes = {
  info: PropTypes.shape({
    icon: PropTypes.element.isRequired,
    title: PropTypes.string.isRequired,
    value: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired
  }).isRequired,
  index: PropTypes.number.isRequired
};

const Contact = () => {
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
          <h1 className="h1 mb-6">Get In Touch</h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Ready to start your next project? Have questions about my services? 
            I&apos;m here to help and would love to hear from you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <ContactForm />
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="h2 mb-6">Contact Information</h2>
              <p className="text-gray-400 mb-8">
                Feel free to reach out through any of these channels. I&apos;m always excited to discuss 
                new opportunities and innovative projects.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <ContactInfoCard key={info.title} info={info} index={index} />
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-6">
              <h3 className="text-lg font-semibold text-accent mb-4">Follow Me</h3>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`p-3 bg-gray-800/50 rounded-lg hover:bg-accent/20 transition-all duration-300 ${social.color}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* WhatsApp Integration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-green-600/20 to-green-500/20 rounded-2xl p-8 mb-16"
        >
          <div className="text-center">
            <div className="mx-auto w-16 h-16 bg-green-500 rounded-full flex items-center justify-center mb-6">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h2 className="h2 mb-4">Quick Chat on WhatsApp</h2>
            <p className="text-xl text-gray-400 mb-6 max-w-2xl mx-auto">
              Prefer instant messaging? Start a conversation with me on WhatsApp for quick questions 
              or to discuss your project requirements.
            </p>
            <a
              href="https://wa.me/15551234567?text=Hi%20Ayoub,%20I%20found%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg transition-all duration-300"
            >
              <MessageSquare className="w-5 h-5" />
              Chat on WhatsApp
            </a>
          </div>
        </motion.div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="h2 mb-8 text-center">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-accent mb-2">What&apos;s your typical project timeline?</h3>
                <p className="text-gray-400">
                  Project timelines vary based on complexity. Simple websites take 2-4 weeks, 
                  while complex applications can take 2-6 months. I&apos;ll provide detailed timelines during our consultation.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-accent mb-2">Do you provide ongoing support?</h3>
                <p className="text-gray-400">
                  Yes! I offer maintenance packages and ongoing support for all projects. 
                  This includes updates, bug fixes, and feature enhancements.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-accent mb-2">Can you work with my existing team?</h3>
                <p className="text-gray-400">
                  Absolutely! I&apos;m experienced in collaborating with existing development teams 
                  and can integrate seamlessly into your workflow.
                </p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-gray-900/50 to-gray-800/50 border-gray-700">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold text-accent mb-2">What makes your approach unique?</h3>
                <p className="text-gray-400">
                  My combination of web development, AI/ML expertise, and actuarial science background 
                  allows me to create data-driven solutions that are both technically sound and business-focused.
                </p>
              </CardContent>
            </Card>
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
            Let&apos;s discuss your ideas and create something amazing together. 
            I&apos;m excited to hear about your vision and help bring it to life.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:ayoub.oublouch@email.com" 
              className="px-8 py-4 bg-gradient-to-r from-accent to-accent/80 text-primary font-semibold rounded-lg hover:from-accent/90 hover:to-accent/70 transition-all duration-300"
            >
              Send Email
            </a>
            <a 
              href="https://wa.me/15551234567" 
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border border-accent text-accent font-semibold rounded-lg hover:bg-accent hover:text-primary transition-all duration-300"
            >
              WhatsApp Chat
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;
