'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { 
  MessageCircle, 
  X, 
  Send, 
  Bot, 
  User,
  Loader2
} from 'lucide-react';

const AIChatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hi! I&apos;m Ayoub&apos;s AI assistant. I can help you learn more about his services, experience, and how to get in touch. What would you like to know?",
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const quickActions = [
    { text: "What services do you offer?", action: "services" },
    { text: "Tell me about your experience", action: "experience" },
    { text: "How can I contact you?", action: "contact" },
    { text: "What's your hourly rate?", action: "pricing" }
  ];

  const getBotResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    if (message.includes('service') || message.includes('offer') || message.includes('do')) {
      return {
        content: "I offer comprehensive services including:\n\n🔹 **Web Development** - React, Next.js, Node.js\n🔹 **AI & Machine Learning** - Custom ML models, LLMs\n🔹 **Actuarial Consulting** - Risk assessment, financial modeling\n🔹 **Data Analytics** - Business intelligence, predictive analytics\n🔹 **E-commerce Solutions** - WordPress, Shopify\n🔹 **API Development** - RESTful and GraphQL APIs\n\nWould you like to know more about any specific service?",
        actions: [
          { text: "View Services", url: "/services" },
          { text: "See My Work", url: "/work" }
        ]
      };
    }
    
    if (message.includes('experience') || message.includes('background') || message.includes('qualification')) {
      return {
        content: "I'm a Full Stack Developer & Actuarial Scientist with:\n\n📊 **4+ years** in web development\n🤖 **3+ years** in AI/ML and data science\n📈 **2+ years** in actuarial science\n\n**Key Achievements:**\n• Developed 15+ web applications\n• Built AI-powered risk assessment platforms\n• Led teams of 5+ developers\n• Reduced application load time by 40%\n\nCheck out my detailed resume for more information!",
        actions: [
          { text: "View Resume", url: "/resume" },
          { text: "See Projects", url: "/work" }
        ]
      };
    }
    
    if (message.includes('contact') || message.includes('reach') || message.includes('get in touch')) {
      return {
        content: "You can reach me through multiple channels:\n\n📧 **Email:** ayoub.oublouch@email.com\n📱 **Phone:** +1 (555) 123-4567\n💬 **WhatsApp:** Quick chat available\n🌍 **Location:** Morocco (Remote work available)\n\nI typically respond within 24 hours. For urgent matters, WhatsApp is the fastest way to reach me!",
        actions: [
          { text: "Send Email", url: "mailto:ayoub.oublouch@email.com" },
          { text: "WhatsApp Chat", url: "https://wa.me/15551234567" },
          { text: "Contact Form", url: "/contact" }
        ]
      };
    }
    
    if (message.includes('price') || message.includes('rate') || message.includes('cost') || message.includes('budget')) {
      return {
        content: "My pricing varies based on project complexity:\n\n💰 **Web Development:** Starting at $2,500\n🤖 **AI/ML Projects:** Starting at $5,000\n📊 **Actuarial Consulting:** Starting at $3,500\n📈 **Data Analytics:** Starting at $2,000\n🛒 **E-commerce:** Starting at $1,800\n⚡ **API Development:** Starting at $1,500\n\nI offer free consultations to discuss your specific needs and provide accurate quotes. Would you like to schedule a call?",
        actions: [
          { text: "Schedule Call", url: "/contact" },
          { text: "WhatsApp Chat", url: "https://wa.me/15551234567" }
        ]
      };
    }
    
    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return {
        content: "Hello! 👋 Great to meet you! I'm here to help you learn more about Ayoub's services and expertise. Feel free to ask me anything about his work, experience, or how to get started on a project!",
        actions: []
      };
    }
    
    if (message.includes('thank') || message.includes('thanks')) {
      return {
        content: "You're very welcome! 😊 I'm here whenever you need more information. Don't hesitate to ask if you have any other questions about Ayoub's services or how to get in touch!",
        actions: []
      };
    }
    
    // Default response
    return {
      content: "That's a great question! While I have information about Ayoub's services, experience, and contact details, I might not have all the specific details you're looking for. \n\nFor more detailed information, I'd recommend:\n• Checking out his resume for full experience details\n• Visiting the services page for comprehensive service information\n• Using the contact form for specific project inquiries\n\nIs there something specific I can help you with?",
      actions: [
        { text: "View Resume", url: "/resume" },
        { text: "Browse Services", url: "/services" },
        { text: "Contact Form", url: "/contact" }
      ]
    };
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse = getBotResponse(inputValue);
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse.content,
        actions: botResponse.actions || [],
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleQuickAction = (action) => {
    setInputValue(action);
    handleSendMessage();
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Chat Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2, type: "spring", stiffness: 200 }}
        className="fixed bottom-6 right-6 z-50"
      >
        <Button
          onClick={() => setIsOpen(!isOpen)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 shadow-lg hover:shadow-xl transition-all duration-300"
        >
          <MessageCircle className="w-6 h-6" />
        </Button>
      </motion.div>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="fixed bottom-24 right-6 w-80 h-96 bg-gray-900 border border-gray-700 rounded-2xl shadow-2xl z-50 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-accent to-accent/80 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold">AI Assistant</h3>
                  <p className="text-white/80 text-xs">Ayoub&apos;s Portfolio Bot</p>
                </div>
              </div>
              <Button
                onClick={() => setIsOpen(false)}
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/20"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                      message.type === 'user'
                        ? 'bg-accent text-white'
                        : 'bg-gray-800 text-gray-100'
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {message.type === 'bot' && (
                        <Bot className="w-4 h-4 mt-1 flex-shrink-0" />
                      )}
                      {message.type === 'user' && (
                        <User className="w-4 h-4 mt-1 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <p className="text-sm whitespace-pre-line">{message.content}</p>
                        {message.actions && message.actions.length > 0 && (
                          <div className="mt-3 space-y-2">
                            {message.actions.map((action, index) => (
                              <a
                                key={index}
                                href={action.url}
                                target={action.url.startsWith('http') ? '_blank' : '_self'}
                                rel={action.url.startsWith('http') ? 'noopener noreferrer' : ''}
                                className="inline-block text-xs bg-accent/20 hover:bg-accent/30 text-accent px-3 py-1 rounded-full transition-colors"
                              >
                                {action.text}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-gray-800 text-gray-100 rounded-2xl px-4 py-2 flex items-center gap-2">
                    <Bot className="w-4 h-4" />
                    <div className="flex gap-1">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                    </div>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length === 1 && (
              <div className="p-4 border-t border-gray-700">
                <p className="text-xs text-gray-400 mb-2">Quick questions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action.text)}
                      className="text-xs bg-gray-800 hover:bg-accent/20 text-gray-300 hover:text-accent px-3 py-1 rounded-full transition-colors"
                    >
                      {action.text}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-gray-700">
              <div className="flex gap-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-gray-800 border-gray-600 focus:border-accent text-sm"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isTyping}
                  size="sm"
                  className="bg-accent hover:bg-accent/80"
                >
                  {isTyping ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default AIChatbot;
