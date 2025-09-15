'use client';

import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { 
  Save, 
  EyeOff,
  Lock,
  Edit,
  Trash2,
  Plus,
  Upload,
  Settings,
  Bell,
  BarChart3,
  CheckCircle,
  AlertCircle,
  RefreshCw,
  MessageSquare,
  Users,
  TrendingUp,
  Globe
} from 'lucide-react';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [analytics, setAnalytics] = useState({
    totalVisits: 0,
    uniqueVisitors: 0,
    pageViews: 0,
    bounceRate: 0
  });

  // Profile data
  const [profileData, setProfileData] = useState({
    name: 'Ayoub Oublouch',
    title: 'Full Stack Developer & Actuarial Scientist',
    email: 'ayoub.oublouch@email.com',
    phone: '+1 (555) 123-4567',
    location: 'Morocco',
    bio: 'Motivated and passionate web developer, with solid expertise in modern web development. Strong technical skills and ability to work in a team.',
    linkedin: 'https://linkedin.com/in/ayoub-oublouch',
    github: 'https://github.com/ayouboublouch',
    twitter: 'https://twitter.com/ayoub_dev',
    instagram: 'https://instagram.com/ayoub._.oh',
    profileImage: '/images/profile.jpg',
    resumeFile: '/resume/Ayoub_Oublouch_Resume.pdf'
  });

  // Skills data
  const [skillsData, setSkillsData] = useState({});

  // Projects data
  const [projectsData, setProjectsData] = useState([]);

  // Settings data
  const [settingsData, setSettingsData] = useState({
    adminPassword: 'admin123',
    githubUsername: 'ayouboublouch',
    analyticsEnabled: true,
    emailNotifications: true,
    maintenanceMode: false,
    siteTitle: 'Ayoub Oublouch - Portfolio',
    siteDescription: 'Professional portfolio of Ayoub Oublouch, a passionate web developer specializing in React, Next.js, WordPress, and Shopify development.',
    theme: 'dark',
    language: 'en'
  });

  // Contact messages
  const [messages, setMessages] = useState([]);

  // Load data on component mount
  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated, loadAllData]);

  const loadAllData = useCallback(async () => {
    try {
      setLoading(true);
      
      // Load profile data
      const profileResponse = await fetch('/api/admin/profile');
      const profile = await profileResponse.json();
      setProfileData(profile);
      
      // Load skills data
      const skillsResponse = await fetch('/api/admin/skills');
      const skills = await skillsResponse.json();
      setSkillsData(skills);
      
      // Load projects data
      const projectsResponse = await fetch('/api/admin/projects');
      const projects = await projectsResponse.json();
      setProjectsData(projects);
      
      // Load settings data
      const settingsResponse = await fetch('/api/admin/settings');
      const settings = await settingsResponse.json();
      setSettingsData(settings);
      
      // Load messages
      const messagesResponse = await fetch('/api/admin/contact');
      const messagesData = await messagesResponse.json();
      setMessages(messagesData);
      
      // Load analytics (mock data for now)
      setAnalytics({
        totalVisits: 1250,
        uniqueVisitors: 890,
        pageViews: 3200,
        bounceRate: 35.2
      });
      
    } catch (error) {
      console.error('Error loading data:', error);
      addNotification('Error loading data', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  const addNotification = (message, type = 'info') => {
    const notification = {
      id: Date.now(),
      message,
      type,
      timestamp: new Date()
    };
    setNotifications(prev => [notification, ...prev.slice(0, 4)]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== notification.id));
    }, 5000);
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/settings');
      const settings = await response.json();
      
      if (password === settings.adminPassword) {
        setIsAuthenticated(true);
        addNotification('Successfully logged in', 'success');
      } else {
        addNotification('Incorrect password', 'error');
      }
    } catch (error) {
      addNotification('Login failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    try {
      setLoading(true);
      
      // Save profile data
      await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profileData)
      });
      
      // Save skills data
      await fetch('/api/admin/skills', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(skillsData)
      });
      
      // Save projects data
      await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(projectsData)
      });
      
      addNotification('All changes saved successfully!', 'success');
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving data:', error);
      addNotification('Error saving data', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async (file, type) => {
    try {
      setLoading(true);
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', type);
      
      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData
      });
      
      const result = await response.json();
      
      if (result.success) {
        if (type === 'profile') {
          setProfileData(prev => ({ ...prev, profileImage: result.fileUrl }));
        } else if (type === 'resume') {
          setProfileData(prev => ({ ...prev, resumeFile: result.fileUrl }));
        }
        addNotification(`${type} uploaded successfully`, 'success');
      } else {
        addNotification(`Failed to upload ${type}`, 'error');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
      addNotification(`Error uploading ${type}`, 'error');
    } finally {
      setLoading(false);
    }
  };

  const addSkill = (category) => {
    const newSkill = prompt('Enter new skill:');
    if (newSkill) {
      setSkillsData(prev => ({
        ...prev,
        [category]: [...(prev[category] || []), newSkill]
      }));
    }
  };

  const removeSkill = (category, skill) => {
    setSkillsData(prev => ({
      ...prev,
      [category]: prev[category].filter(s => s !== skill)
    }));
  };

  const addProject = () => {
    const newProject = {
      id: `project-${Date.now()}`,
      name: 'New Project',
      description: 'Project description',
      type: 'Web Development',
      technologies: [],
      url: '',
      github: '',
      featured: false,
      status: 'In Progress',
      isGitHub: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    setProjectsData(prev => [...prev, newProject]);
  };

  const updateProject = (id, field, value) => {
    setProjectsData(prev => 
      prev.map(project => 
        project.id === id ? { ...project, [field]: value, updatedAt: new Date().toISOString() } : project
      )
    );
  };

  const deleteProject = async (id) => {
    if (confirm('Are you sure you want to delete this project?')) {
      try {
        const response = await fetch(`/api/admin/projects?id=${id}`, {
          method: 'DELETE'
        });
        
        if (response.ok) {
          setProjectsData(prev => prev.filter(project => project.id !== id));
          addNotification('Project deleted successfully', 'success');
        } else {
          addNotification('Failed to delete project', 'error');
        }
      } catch (error) {
        console.error('Error deleting project:', error);
        addNotification('Error deleting project', 'error');
      }
    }
  };

  const updateSettings = async () => {
    try {
      setLoading(true);
      await fetch('/api/admin/settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settingsData)
      });
      addNotification('Settings updated successfully', 'success');
    } catch (error) {
      console.error('Error updating settings:', error);
      addNotification('Error updating settings', 'error');
    } finally {
      setLoading(false);
    }
  };

  const markMessageAsRead = (messageId) => {
    setMessages(prev => 
      prev.map(msg => 
        msg.id === messageId ? { ...msg, read: true } : msg
      )
    );
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <Card className="w-96 bg-gray-800 border-gray-700">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mb-4">
              <Lock className="w-8 h-8 text-accent" />
            </div>
            <CardTitle className="text-2xl text-accent">Admin Access</CardTitle>
            <CardDescription>Enter password to access the admin dashboard</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="Enter admin password"
                className="bg-gray-700 border-gray-600"
                disabled={loading}
              />
            </div>
            <Button 
              onClick={handleLogin}
              className="w-full bg-gradient-to-r from-accent to-accent/80"
              disabled={loading}
            >
              {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Lock className="w-4 h-4 mr-2" />}
              Access Dashboard
            </Button>
            <p className="text-xs text-gray-400 text-center">
              Demo password: admin123
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-accent">Admin Dashboard</h1>
            <p className="text-gray-400">Manage your portfolio content and settings</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-primary"
            >
              {isEditing ? <EyeOff className="w-4 h-4 mr-2" /> : <Edit className="w-4 h-4 mr-2" />}
              {isEditing ? 'Preview Mode' : 'Edit Mode'}
            </Button>
            {isEditing && (
              <Button
                onClick={handleSave}
                className="bg-gradient-to-r from-accent to-accent/80"
                disabled={loading}
              >
                {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                Save Changes
              </Button>
            )}
          </div>
        </div>

        {/* Notifications */}
        {notifications.length > 0 && (
          <div className="fixed top-4 right-4 z-50 space-y-2">
            {notifications.map(notification => (
              <div
                key={notification.id}
                className={`p-4 rounded-lg shadow-lg ${
                  notification.type === 'success' ? 'bg-green-600' :
                  notification.type === 'error' ? 'bg-red-600' :
                  'bg-blue-600'
                } text-white flex items-center gap-2`}
              >
                {notification.type === 'success' ? <CheckCircle className="w-5 h-5" /> :
                 notification.type === 'error' ? <AlertCircle className="w-5 h-5" /> :
                 <Bell className="w-5 h-5" />}
                {notification.message}
              </div>
            ))}
          </div>
        )}

        {/* Analytics Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Total Visits</p>
                  <p className="text-2xl font-bold text-accent">{analytics.totalVisits.toLocaleString()}</p>
                </div>
                <Users className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Unique Visitors</p>
                  <p className="text-2xl font-bold text-accent">{analytics.uniqueVisitors.toLocaleString()}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Page Views</p>
                  <p className="text-2xl font-bold text-accent">{analytics.pageViews.toLocaleString()}</p>
                </div>
                <BarChart3 className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-800 border-gray-700">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-400">Bounce Rate</p>
                  <p className="text-2xl font-bold text-accent">{analytics.bounceRate}%</p>
                </div>
                <Globe className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-6 bg-gray-800">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">Personal Information</CardTitle>
                <CardDescription>Update your personal details and contact information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={profileData.name}
                      onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="title">Professional Title</Label>
                    <Input
                      id="title"
                      value={profileData.title}
                      onChange={(e) => setProfileData(prev => ({ ...prev, title: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={profileData.email}
                      onChange={(e) => setProfileData(prev => ({ ...prev, email: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={profileData.phone}
                      onChange={(e) => setProfileData(prev => ({ ...prev, phone: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={profileData.location}
                      onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={profileData.bio}
                    onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                    disabled={!isEditing}
                    rows={4}
                    className="bg-gray-700 border-gray-600"
                  />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">Social Links</CardTitle>
                <CardDescription>Update your social media and professional links</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="linkedin">LinkedIn</Label>
                    <Input
                      id="linkedin"
                      value={profileData.linkedin}
                      onChange={(e) => setProfileData(prev => ({ ...prev, linkedin: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="github">GitHub</Label>
                    <Input
                      id="github"
                      value={profileData.github}
                      onChange={(e) => setProfileData(prev => ({ ...prev, github: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitter">Twitter</Label>
                    <Input
                      id="twitter"
                      value={profileData.twitter}
                      onChange={(e) => setProfileData(prev => ({ ...prev, twitter: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={profileData.instagram}
                      onChange={(e) => setProfileData(prev => ({ ...prev, instagram: e.target.value }))}
                      disabled={!isEditing}
                      className="bg-gray-700 border-gray-600"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">File Management</CardTitle>
                <CardDescription>Upload and manage your profile image and resume</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Profile Image</Label>
                  <div className="flex gap-2">
                    <Input
                      value={profileData.profileImage}
                      className="bg-gray-700 border-gray-600"
                      disabled
                    />
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0], 'profile')}
                      className="hidden"
                      id="profile-upload"
                    />
                    <Button 
                      variant="outline" 
                      className="border-accent text-accent"
                      onClick={() => document.getElementById('profile-upload').click()}
                      disabled={!isEditing}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Resume File</Label>
                  <div className="flex gap-2">
                    <Input
                      value={profileData.resumeFile}
                      className="bg-gray-700 border-gray-600"
                      disabled
                    />
                    <input
                      type="file"
                      accept=".pdf"
                      onChange={(e) => e.target.files[0] && handleFileUpload(e.target.files[0], 'resume')}
                      className="hidden"
                      id="resume-upload"
                    />
                    <Button 
                      variant="outline" 
                      className="border-accent text-accent"
                      onClick={() => document.getElementById('resume-upload').click()}
                      disabled={!isEditing}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      Upload
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Skills Tab */}
          <TabsContent value="skills" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">Technical Skills</CardTitle>
                <CardDescription>Manage your skills and expertise areas</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {Object.entries(skillsData).map(([category, skills]) => (
                  <div key={category} className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-lg font-semibold text-accent">{category}</h4>
                      {isEditing && (
                        <Button
                          onClick={() => addSkill(category)}
                          size="sm"
                          variant="outline"
                          className="border-accent text-accent hover:bg-accent hover:text-primary"
                        >
                          <Plus className="w-4 h-4 mr-1" />
                          Add Skill
                        </Button>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <div key={index} className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded-full">
                          <span className="text-sm">{skill}</span>
                          {isEditing && (
                            <button
                              onClick={() => removeSkill(category, skill)}
                              className="text-red-400 hover:text-red-300"
                            >
                              <Trash2 className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="flex justify-between items-center">
              <CardTitle className="text-accent">Projects Management</CardTitle>
              {isEditing && (
                <Button
                  onClick={addProject}
                  className="bg-gradient-to-r from-accent to-accent/80"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add Project
                </Button>
              )}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projectsData.map((project) => (
                <Card key={project.id} className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <Input
                          value={project.name}
                          onChange={(e) => updateProject(project.id, 'name', e.target.value)}
                          disabled={!isEditing}
                          className="text-lg font-semibold bg-transparent border-none p-0 h-auto"
                        />
                        <Input
                          value={project.type}
                          onChange={(e) => updateProject(project.id, 'type', e.target.value)}
                          disabled={!isEditing}
                          className="text-sm text-gray-400 bg-transparent border-none p-0 h-auto mt-1"
                        />
                      </div>
                      {isEditing && (
                        <Button
                          onClick={() => deleteProject(project.id)}
                          size="sm"
                          variant="ghost"
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea
                        value={project.description}
                        onChange={(e) => updateProject(project.id, 'description', e.target.value)}
                        disabled={!isEditing}
                        rows={3}
                        className="bg-gray-700 border-gray-600"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div className="space-y-1">
                        <Label>URL</Label>
                        <Input
                          value={project.url}
                          onChange={(e) => updateProject(project.id, 'url', e.target.value)}
                          disabled={!isEditing}
                          className="bg-gray-700 border-gray-600"
                        />
                      </div>
                      <div className="space-y-1">
                        <Label>GitHub</Label>
                        <Input
                          value={project.github}
                          onChange={(e) => updateProject(project.id, 'github', e.target.value)}
                          disabled={!isEditing}
                          className="bg-gray-700 border-gray-600"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={project.featured}
                        onChange={(e) => updateProject(project.id, 'featured', e.target.checked)}
                        disabled={!isEditing}
                        className="rounded"
                      />
                      <Label className="text-sm">Featured Project</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={project.status === 'Completed' ? 'default' : 'outline'}>
                        {project.status}
                      </Badge>
                      {project.isGitHub && (
                        <Badge variant="outline" className="text-green-400">
                          <Github className="w-3 h-3 mr-1" />
                          GitHub
                        </Badge>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent flex items-center gap-2">
                  <MessageSquare className="w-5 h-5" />
                  Contact Messages
                </CardTitle>
                <CardDescription>View and manage messages from your contact form</CardDescription>
              </CardHeader>
              <CardContent>
                {messages.length === 0 ? (
                  <p className="text-gray-400 text-center py-8">No messages yet</p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <Card key={message.id} className={`bg-gray-700 border-gray-600 ${!message.read ? 'border-accent/50' : ''}`}>
                        <CardContent className="p-4">
                          <div className="flex justify-between items-start mb-2">
                            <div>
                              <h4 className="font-semibold text-accent">{message.name}</h4>
                              <p className="text-sm text-gray-400">{message.email}</p>
                            </div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs text-gray-500">
                                {new Date(message.timestamp).toLocaleDateString()}
                              </span>
                              {!message.read && (
                                <Badge variant="outline" className="text-accent">
                                  New
                                </Badge>
                              )}
                            </div>
                          </div>
                          <p className="text-gray-300">{message.message}</p>
                          {!message.read && (
                            <Button
                              size="sm"
                              variant="outline"
                              className="mt-2 border-accent text-accent"
                              onClick={() => markMessageAsRead(message.id)}
                            >
                              Mark as Read
                            </Button>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent flex items-center gap-2">
                  <BarChart3 className="w-5 h-5" />
                  Portfolio Analytics
                </CardTitle>
                <CardDescription>Track your portfolio performance and visitor insights</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-accent">Traffic Overview</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span>Total Visits</span>
                        <span className="text-accent font-semibold">{analytics.totalVisits.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Unique Visitors</span>
                        <span className="text-accent font-semibold">{analytics.uniqueVisitors.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Page Views</span>
                        <span className="text-accent font-semibold">{analytics.pageViews.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Bounce Rate</span>
                        <span className="text-accent font-semibold">{analytics.bounceRate}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold text-accent">Top Pages</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span>Home</span>
                        <span className="text-gray-400">45%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Projects</span>
                        <span className="text-gray-400">25%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Resume</span>
                        <span className="text-gray-400">15%</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Contact</span>
                        <span className="text-gray-400">10%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Settings Tab */}
          <TabsContent value="settings" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent flex items-center gap-2">
                  <Settings className="w-5 h-5" />
                  Dashboard Settings
                </CardTitle>
                <CardDescription>Configure your admin dashboard and portfolio settings</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="adminPassword">Admin Password</Label>
                  <Input
                    id="adminPassword"
                    type="password"
                    value={settingsData.adminPassword}
                    onChange={(e) => setSettingsData(prev => ({ ...prev, adminPassword: e.target.value }))}
                    disabled={!isEditing}
                    className="bg-gray-700 border-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="githubUsername">GitHub Username</Label>
                  <Input
                    id="githubUsername"
                    value={settingsData.githubUsername}
                    onChange={(e) => setSettingsData(prev => ({ ...prev, githubUsername: e.target.value }))}
                    disabled={!isEditing}
                    className="bg-gray-700 border-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="siteTitle">Site Title</Label>
                  <Input
                    id="siteTitle"
                    value={settingsData.siteTitle}
                    onChange={(e) => setSettingsData(prev => ({ ...prev, siteTitle: e.target.value }))}
                    disabled={!isEditing}
                    className="bg-gray-700 border-gray-600"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="siteDescription">Site Description</Label>
                  <Textarea
                    id="siteDescription"
                    value={settingsData.siteDescription}
                    onChange={(e) => setSettingsData(prev => ({ ...prev, siteDescription: e.target.value }))}
                    disabled={!isEditing}
                    rows={3}
                    className="bg-gray-700 border-gray-600"
                  />
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={settingsData.analyticsEnabled}
                      onChange={(e) => setSettingsData(prev => ({ ...prev, analyticsEnabled: e.target.checked }))}
                      disabled={!isEditing}
                      className="rounded"
                    />
                    <Label>Enable Analytics</Label>
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={settingsData.emailNotifications}
                      onChange={(e) => setSettingsData(prev => ({ ...prev, emailNotifications: e.target.checked }))}
                      disabled={!isEditing}
                      className="rounded"
                    />
                    <Label>Email Notifications</Label>
                  </div>
                </div>
                {isEditing && (
                  <Button
                    onClick={updateSettings}
                    className="bg-gradient-to-r from-accent to-accent/80"
                    disabled={loading}
                  >
                    {loading ? <RefreshCw className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                    Update Settings
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default AdminDashboard;