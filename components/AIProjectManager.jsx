'use client';

import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Plus, 
  Bot, 
  Sparkles, 
  Wand2, 
  Save, 
  Code,
  ShoppingCart,
  Globe
} from 'lucide-react';
import PropTypes from 'prop-types';

const AIProjectManager = ({ onProjectAdded, onProjectUpdated, onProjectDeleted }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isAIGenerating, setIsAIGenerating] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'wordpress',
    url: '',
    image: '',
    technologies: [],
    client: '',
    featured: false,
    completedAt: new Date().toISOString().split('T')[0]
  });
  const [newTech, setNewTech] = useState('');

  const projectTypes = [
    { value: 'wordpress', label: 'WordPress', icon: <Globe className="w-4 h-4" /> },
    { value: 'shopify', label: 'Shopify', icon: <ShoppingCart className="w-4 h-4" /> },
    { value: 'custom', label: 'Custom Web App', icon: <Code className="w-4 h-4" /> }
  ];

  const commonTechnologies = {
    wordpress: ['WordPress', 'PHP', 'MySQL', 'JavaScript', 'CSS', 'WooCommerce', 'Elementor', 'ACF'],
    shopify: ['Shopify', 'Liquid', 'JavaScript', 'CSS', 'Shopify Apps', 'Shopify CLI', 'GraphQL'],
    custom: ['React', 'Next.js', 'Node.js', 'TypeScript', 'Tailwind CSS', 'MongoDB', 'PostgreSQL']
  };

  const handleAIGenerate = async () => {
    setIsAIGenerating(true);
    
    // Simulate AI generation (in real implementation, call OpenAI API)
    setTimeout(() => {
      const aiSuggestions = {
        name: `AI-Generated ${formData.type.charAt(0).toUpperCase() + formData.type.slice(1)} Project`,
        description: `A professional ${formData.type} project with modern design and functionality. Features include responsive design, SEO optimization, and user-friendly interface.`,
        technologies: commonTechnologies[formData.type] || ['JavaScript', 'CSS', 'HTML']
      };
      
      setFormData(prev => ({
        ...prev,
        name: aiSuggestions.name,
        description: aiSuggestions.description,
        technologies: aiSuggestions.technologies
      }));
      
      setIsAIGenerating(false);
      console.log('AI suggestions generated!');
    }, 2000);
  };

  const handleAddTechnology = () => {
    if (newTech.trim() && !formData.technologies.includes(newTech.trim())) {
      setFormData(prev => ({
        ...prev,
        technologies: [...prev.technologies, newTech.trim()]
      }));
      setNewTech('');
    }
  };

  const handleRemoveTechnology = (tech) => {
    setFormData(prev => ({
      ...prev,
      technologies: prev.technologies.filter(t => t !== tech)
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/projects', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const newProject = await response.json();
        onProjectAdded?.(newProject.project);
        console.log('Project added successfully!');
        setIsOpen(false);
        setFormData({
          name: '',
          description: '',
          type: 'wordpress',
          url: '',
          image: '',
          technologies: [],
          client: '',
          featured: false,
          completedAt: new Date().toISOString().split('T')[0]
        });
      } else {
        throw new Error('Failed to add project');
      }
    } catch (error) {
      console.error('Failed to add project:', error);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70">
          <Plus className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </DialogTrigger>
      
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Bot className="w-5 h-5" />
            AI-Powered Project Manager
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* AI Generation Section */}
          <Card className="bg-gradient-to-r from-purple-900/20 to-blue-900/20 border-purple-500/20">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                AI Assistant
              </CardTitle>
              <CardDescription>
                Let AI help generate project details based on the project type
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                type="button"
                variant="outline"
                onClick={handleAIGenerate}
                disabled={isAIGenerating}
                className="w-full"
              >
                {isAIGenerating ? (
                  <>
                    <Wand2 className="w-4 h-4 mr-2 animate-spin" />
                    AI is generating...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 mr-2" />
                    Generate with AI
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Project Type */}
          <div className="space-y-2">
            <Label>Project Type</Label>
            <Select value={formData.type} onValueChange={(value) => setFormData(prev => ({ ...prev, type: value, technologies: [] }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {projectTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    <div className="flex items-center gap-2">
                      {type.icon}
                      {type.label}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Project Name */}
          <div className="space-y-2">
            <Label htmlFor="name">Project Name</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Enter project name"
              required
            />
          </div>

          {/* Description */}
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="Describe your project..."
              rows={4}
              required
            />
          </div>

          {/* URL */}
          <div className="space-y-2">
            <Label htmlFor="url">Project URL</Label>
            <Input
              id="url"
              type="url"
              value={formData.url}
              onChange={(e) => setFormData(prev => ({ ...prev, url: e.target.value }))}
              placeholder="https://example.com"
            />
          </div>

          {/* Client */}
          <div className="space-y-2">
            <Label htmlFor="client">Client (Optional)</Label>
            <Input
              id="client"
              value={formData.client}
              onChange={(e) => setFormData(prev => ({ ...prev, client: e.target.value }))}
              placeholder="Client name or company"
            />
          </div>

          {/* Technologies */}
          <div className="space-y-2">
            <Label>Technologies</Label>
            <div className="flex gap-2">
              <Input
                value={newTech}
                onChange={(e) => setNewTech(e.target.value)}
                placeholder="Add technology"
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    handleAddTechnology();
                  }
                }}
              />
              <Button type="button" onClick={handleAddTechnology} variant="outline">
                Add
              </Button>
            </div>
            
            {/* Suggested Technologies */}
            <div className="space-y-2">
              <p className="text-sm text-gray-400">Suggested for {formData.type}:</p>
              <div className="flex flex-wrap gap-2">
                {commonTechnologies[formData.type]?.map((tech) => (
                  <Button
                    key={tech}
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (!formData.technologies.includes(tech)) {
                        setFormData(prev => ({
                          ...prev,
                          technologies: [...prev.technologies, tech]
                        }));
                      }
                    }}
                    disabled={formData.technologies.includes(tech)}
                  >
                    {tech}
                  </Button>
                ))}
              </div>
            </div>

            {/* Selected Technologies */}
            <div className="flex flex-wrap gap-2">
              {formData.technologies.map((tech) => (
                <Badge key={tech} variant="secondary" className="flex items-center gap-1">
                  {tech}
                  <button
                    type="button"
                    onClick={() => handleRemoveTechnology(tech)}
                    className="ml-1 hover:text-red-400"
                  >
                    ×
                  </button>
                </Badge>
              ))}
            </div>
          </div>

          {/* Completion Date */}
          <div className="space-y-2">
            <Label htmlFor="completedAt">Completion Date</Label>
            <Input
              id="completedAt"
              type="date"
              value={formData.completedAt}
              onChange={(e) => setFormData(prev => ({ ...prev, completedAt: e.target.value }))}
            />
          </div>

          {/* Featured Toggle */}
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="featured"
              checked={formData.featured}
              onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
              className="rounded"
            />
            <Label htmlFor="featured">Featured Project</Label>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" className="bg-gradient-to-r from-accent to-accent/80">
              <Save className="w-4 h-4 mr-2" />
              Save Project
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

AIProjectManager.propTypes = {
  onProjectAdded: PropTypes.func,
  onProjectUpdated: PropTypes.func,
  onProjectDeleted: PropTypes.func,
};

export default AIProjectManager;
