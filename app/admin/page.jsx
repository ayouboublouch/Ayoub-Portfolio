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
  CheckCircle,
  AlertCircle,
  RefreshCw,
  Github
} from 'lucide-react';

const AdminDashboard = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(false);
  const [notifications, setNotifications] = useState([]);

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
  const [newCategoryName, setNewCategoryName] = useState('');
  const [categoryNewSkill, setCategoryNewSkill] = useState({});

  // Projects data
  const [projectsData, setProjectsData] = useState([]);
  // Projects UX state
  const [projectSearch, setProjectSearch] = useState('');
  const [projectFilter, setProjectFilter] = useState('all'); // all | github | wordpress | shopify | featured
  const [selectedProjectIds, setSelectedProjectIds] = useState(new Set());

  // Resume-related data
  const [experienceData, setExperienceData] = useState([]);
  const [educationData, setEducationData] = useState([]);
  const [certificationsData, setCertificationsData] = useState([]);
  const [servicesData, setServicesData] = useState([]);

  // Removed settings data and tab to simplify UI

  // Removed messages state (not used)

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
      
      // Load experience
      const expRes = await fetch('/api/admin/experience');
      if (expRes.ok) setExperienceData(await expRes.json());
      // Load education
      const eduRes = await fetch('/api/admin/education');
      if (eduRes.ok) setEducationData(await eduRes.json());
      // Load certifications
      const certRes = await fetch('/api/admin/certifications');
      if (certRes.ok) setCertificationsData(await certRes.json());
      // Load services
      const srvRes = await fetch('/api/admin/services');
      if (srvRes.ok) setServicesData(await srvRes.json());

      // Removed settings load
      
      // Removed messages fetch and analytics mock load
      
    } catch (error) {
      console.error('Error loading data:', error);
      addNotification('Error loading data', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  // Load data on component mount
  useEffect(() => {
    if (isAuthenticated) {
      loadAllData();
    }
  }, [isAuthenticated, loadAllData]);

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

  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email || '');
  const validateUrl = (url) => !url || /^https?:\/\/[\S]+$/.test(url);
  const validateProfile = () => {
    if (!profileData.name?.trim()) return 'Name is required';
    if (!validateEmail(profileData.email)) return 'A valid email is required';
    if (!profileData.phone?.trim()) return 'Phone is required';
    return null;
  };
  const validateProjects = () => {
    for (const p of projectsData) {
      if (!p.name?.trim()) return 'Each project must have a name';
      if (!validateUrl(p.url)) return `Project "${p.name}" has an invalid URL`;
      if (!validateUrl(p.github)) return `Project "${p.name}" has an invalid GitHub URL`;
    }
    return null;
  };

  const handleLogin = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/admin/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });
      if (response.ok) {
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
      // Validate
      const profileErr = validateProfile();
      if (profileErr) {
        addNotification(profileErr, 'error');
        return;
      }
      const projectsErr = validateProjects();
      if (projectsErr) {
        addNotification(projectsErr, 'error');
        return;
      }
      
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

      // Save experience data
      await fetch('/api/admin/experience', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(experienceData)
      });
      // Save education data
      await fetch('/api/admin/education', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(educationData)
      });
      // Save certifications data
      await fetch('/api/admin/certifications', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(certificationsData)
      });
      // Save services data
      await fetch('/api/admin/services', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(servicesData)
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
    const newSkillName = (categoryNewSkill[category] || '').trim();
    if (!newSkillName) return;
    setSkillsData(prev => ({
      ...prev,
      [category]: [...(prev[category] || []), { name: newSkillName, level: '', years: '' }]
    }));
    setCategoryNewSkill(prev => ({ ...prev, [category]: '' }));
  };

  const removeSkill = (category, index) => {
    setSkillsData(prev => ({
      ...prev,
      [category]: prev[category].filter((_, i) => i !== index)
    }));
  };

  const updateSkillName = (category, index, value) => {
    setSkillsData(prev => ({
      ...prev,
      [category]: prev[category].map((s, i) => i === index ? { ...s, name: value } : s)
    }));
  };

  const updateSkillLevel = (category, index, value) => {
    setSkillsData(prev => ({
      ...prev,
      [category]: prev[category].map((s, i) => i === index ? { ...s, level: value } : s)
    }));
  };

  const updateSkillYears = (category, index, value) => {
    setSkillsData(prev => ({
      ...prev,
      [category]: prev[category].map((s, i) => i === index ? { ...s, years: value } : s)
    }));
  };

  const addCategory = () => {
    const name = newCategoryName.trim();
    if (!name) return;
    setSkillsData(prev => ({
      ...(prev || {}),
      [name]: prev?.[name] || []
    }));
    setNewCategoryName('');
  };

  const deleteCategory = (category) => {
    // eslint-disable-next-line no-alert
    if (!confirm(`Delete category "${category}" and all its skills?`)) return;
    setSkillsData(prev => {
      const next = { ...prev };
      delete next[category];
      return next;
    });
  };

  const renameCategory = (oldName, newName) => {
    const nextName = newName.trim();
    if (!nextName || nextName === oldName) return;
    setSkillsData(prev => {
      if (prev[nextName]) return prev; // avoid overwrite existing category
      const entries = Object.entries(prev).map(([k, v]) => k === oldName ? [nextName, v] : [k, v]);
      return Object.fromEntries(entries);
    });
    setCategoryNewSkill(prev => {
      const cpy = { ...prev };
      if (cpy[oldName] !== undefined) {
        cpy[nextName] = cpy[oldName];
        delete cpy[oldName];
      }
      return cpy;
    });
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
    addNotification('Project added. Don\'t forget to save changes.', 'success');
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
          setSelectedProjectIds(prev => {
            const next = new Set(prev);
            next.delete(id);
            return next;
          });
        } else {
          addNotification('Failed to delete project', 'error');
        }
      } catch (error) {
        console.error('Error deleting project:', error);
        addNotification('Error deleting project', 'error');
      }
    }
  };

  // Derived: filtered and searched projects
  const filteredProjects = projectsData.filter((p) => {
    const matchesSearch = projectSearch.trim().length === 0 ||
      (p.name || '').toLowerCase().includes(projectSearch.toLowerCase()) ||
      (p.description || '').toLowerCase().includes(projectSearch.toLowerCase());
    if (!matchesSearch) return false;
    if (projectFilter === 'all') return true;
    if (projectFilter === 'featured') return Boolean(p.featured);
    if (projectFilter === 'github') return Boolean(p.isGitHub);
    return (p.type || '').toLowerCase() === projectFilter;
  });

  const isAllVisibleSelected = filteredProjects.length > 0 && filteredProjects.every(p => selectedProjectIds.has(p.id));

  const toggleSelectProject = (id) => {
    setSelectedProjectIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const selectAllVisible = () => {
    setSelectedProjectIds(prev => {
      const next = new Set(prev);
      if (isAllVisibleSelected) {
        filteredProjects.forEach(p => next.delete(p.id));
      } else {
        filteredProjects.forEach(p => next.add(p.id));
      }
      return next;
    });
  };

  const clearSelection = () => setSelectedProjectIds(new Set());

  const bulkDeleteSelected = async () => {
    if (selectedProjectIds.size === 0) return;
    if (!confirm(`Delete ${selectedProjectIds.size} selected project(s)?`)) return;
    try {
      const ids = Array.from(selectedProjectIds);
      for (const id of ids) {
        await fetch(`/api/admin/projects?id=${id}`, { method: 'DELETE' });
      }
      setProjectsData(prev => prev.filter(p => !selectedProjectIds.has(p.id)));
      clearSelection();
      addNotification('Selected projects deleted', 'success');
    } catch (e) {
      console.error(e);
      addNotification('Bulk delete failed', 'error');
    }
  };

  const bulkSetFeatured = (featured) => {
    if (selectedProjectIds.size === 0) return;
    setProjectsData(prev => prev.map(p => selectedProjectIds.has(p.id) ? { ...p, featured } : p));
    addNotification(`Marked ${selectedProjectIds.size} project(s) as ${featured ? 'featured' : 'not featured'}. Save to persist.`, 'success');
  };

  // Removed settings update handler

  // Removed message read handler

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

        {/* Analytics Overview removed */}

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-7 bg-gray-800">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
            <TabsTrigger value="experience">Experience</TabsTrigger>
            <TabsTrigger value="education">Education</TabsTrigger>
            <TabsTrigger value="certifications">Certifications</TabsTrigger>
            <TabsTrigger value="services">Services</TabsTrigger>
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
                {isEditing && (
                  <div className="p-4 border border-gray-700 rounded-lg flex flex-col sm:flex-row gap-2">
                    <Input
                      placeholder="New category name (e.g., Frontend Development)"
                      value={newCategoryName}
                      onChange={(e)=> setNewCategoryName(e.target.value)}
                      className="bg-gray-700 border-gray-600"
                    />
                    <Button onClick={addCategory} className="bg-gradient-to-r from-accent to-accent/80">
                      <Plus className="w-4 h-4 mr-2" /> Add Category
                    </Button>
                  </div>
                )}

                {Object.entries(skillsData).map(([category, skills]) => (
                  <div key={category} className="space-y-4 p-4 border border-gray-700 rounded-lg">
                    <div className="flex items-center justify-between gap-3">
                      {isEditing ? (
                        <Input
                          defaultValue={category}
                          onBlur={(e)=> renameCategory(category, e.target.value)}
                          className="bg-gray-700 border-gray-600 font-semibold"
                        />
                      ) : (
                        <h4 className="text-lg font-semibold text-accent">{category}</h4>
                      )}
                      {isEditing && (
                        <Button
                          onClick={() => deleteCategory(category)}
                          size="sm"
                          variant="ghost"
                          className="text-red-400 hover:text-red-300"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      {skills.map((skill, index) => (
                        <div key={index} className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded-full">
                          {isEditing ? (
                            <div className="flex items-center gap-1">
                              <Input
                                value={skill.name || ''}
                                onChange={(e)=> updateSkillName(category, index, e.target.value)}
                                className="h-8 bg-gray-600 border-gray-500 text-sm w-20"
                                placeholder="Name"
                              />
                              <Input
                                value={skill.level || ''}
                                onChange={(e)=> updateSkillLevel(category, index, e.target.value)}
                                className="h-8 bg-gray-600 border-gray-500 text-sm w-16"
                                placeholder="Level"
                              />
                              <Input
                                value={skill.years || ''}
                                onChange={(e)=> updateSkillYears(category, index, e.target.value)}
                                className="h-8 bg-gray-600 border-gray-500 text-sm w-12"
                                placeholder="Years"
                              />
                              <button
                                onClick={() => removeSkill(category, index)}
                                className="text-red-400 hover:text-red-300"
                                aria-label="remove-skill"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          ) : (
                            <span className="text-sm">
                              {skill.name || skill}
                              {skill.level && ` (${skill.level})`}
                              {skill.years && ` - ${skill.years} years`}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {isEditing && (
                      <div className="flex items-center gap-2">
                        <Input
                          placeholder="Add new skill"
                          value={categoryNewSkill[category] || ''}
                          onChange={(e)=> setCategoryNewSkill(prev => ({ ...prev, [category]: e.target.value }))}
                          className="bg-gray-700 border-gray-600 max-w-xs"
                        />
                        <Button onClick={()=> addSkill(category)} variant="outline" className="border-accent text-accent hover:bg-accent hover:text-primary">
                          <Plus className="w-4 h-4 mr-1" /> Add Skill
                        </Button>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Projects Tab */}
          <TabsContent value="projects" className="space-y-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col md:flex-row md:items-center gap-3 md:justify-between">
                <CardTitle className="text-accent">Projects Management</CardTitle>
                <div className="flex flex-col sm:flex-row gap-2 w-full md:w-auto">
                  <Input
                    placeholder="Search by name or description..."
                    value={projectSearch}
                    onChange={(e)=> setProjectSearch(e.target.value)}
                    className="bg-gray-700 border-gray-600"
                  />
                  <select
                    value={projectFilter}
                    onChange={(e)=> setProjectFilter(e.target.value)}
                    className="bg-gray-700 border border-gray-600 rounded-md px-3 py-2 text-sm"
                  >
                    <option value="all">All</option>
                    <option value="featured">Featured</option>
                    <option value="github">GitHub</option>
                    <option value="wordpress">WordPress</option>
                    <option value="shopify">Shopify</option>
                    <option value="custom">Custom</option>
                  </select>
                  {isEditing && (
                    <Button onClick={addProject} className="bg-gradient-to-r from-accent to-accent/80">
                      <Plus className="w-4 h-4 mr-2" /> Add Project
                    </Button>
                  )}
                </div>
              </div>

              {selectedProjectIds.size > 0 && (
                <div className="flex flex-wrap items-center gap-2 p-3 bg-gray-800 border border-gray-700 rounded-md">
                  <span className="text-sm text-gray-300">{selectedProjectIds.size} selected</span>
                  <Button size="sm" variant="outline" className="border-accent text-accent" onClick={()=> bulkSetFeatured(true)} disabled={!isEditing}>Mark Featured</Button>
                  <Button size="sm" variant="outline" className="border-accent text-accent" onClick={()=> bulkSetFeatured(false)} disabled={!isEditing}>Unmark Featured</Button>
                  <Button size="sm" className="bg-red-600 hover:bg-red-500" onClick={bulkDeleteSelected}>Delete Selected</Button>
                  <Button size="sm" variant="ghost" className="text-gray-300" onClick={clearSelection}>Clear</Button>
                </div>
              )}

              <div className="flex items-center gap-2 text-sm text-gray-400">
                <input type="checkbox" className="rounded" checked={isAllVisibleSelected} onChange={selectAllVisible} />
                <span>Select all {filteredProjects.length} shown</span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredProjects.map((project) => (
                <Card key={project.id} className="bg-gray-800 border-gray-700">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        {isEditing && (
                          <div className="mb-2 flex items-center gap-2">
                            <input
                              type="checkbox"
                              className="rounded"
                              checked={selectedProjectIds.has(project.id)}
                              onChange={()=> toggleSelectProject(project.id)}
                            />
                            <span className="text-xs text-gray-400">Select</span>
                          </div>
                        )}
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

          {/* Experience Tab */}
          <TabsContent value="experience" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">Professional Experience</CardTitle>
                <CardDescription>Manage your work history</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {experienceData.map((item, idx) => (
                  <div key={idx} className="p-4 border border-gray-700 rounded-lg space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input value={item.title || ''} onChange={(e)=>{
                        const v=[...experienceData]; v[idx]={...v[idx], title:e.target.value}; setExperienceData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Title" />
                      <Input value={item.company || ''} onChange={(e)=>{
                        const v=[...experienceData]; v[idx]={...v[idx], company:e.target.value}; setExperienceData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Company" />
                      <Input value={item.period || ''} onChange={(e)=>{
                        const v=[...experienceData]; v[idx]={...v[idx], period:e.target.value}; setExperienceData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Period" />
                      <Input value={item.location || ''} onChange={(e)=>{
                        const v=[...experienceData]; v[idx]={...v[idx], location:e.target.value}; setExperienceData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Location" />
                </div>
                    <Textarea value={item.description || ''} onChange={(e)=>{
                      const v=[...experienceData]; v[idx]={...v[idx], description:e.target.value}; setExperienceData(v);
                    }} disabled={!isEditing} rows={3} className="bg-gray-700 border-gray-600" placeholder="Description" />
                    {isEditing && (
                      <Button variant="ghost" className="text-red-400" onClick={()=>{
                        setExperienceData(experienceData.filter((_,i)=>i!==idx));
                      }}>Remove</Button>
                    )}
                </div>
                ))}
                {isEditing && (
                  <Button onClick={()=> setExperienceData([...(experienceData||[]), { title:'', company:'', period:'', location:'', description:'' }])} className="bg-gradient-to-r from-accent to-accent/80">
                    <Plus className="w-4 h-4 mr-2" /> Add Experience
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Education Tab */}
          <TabsContent value="education" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">Education</CardTitle>
                <CardDescription>Manage your education history</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {educationData.map((item, idx) => (
                  <div key={idx} className="p-4 border border-gray-700 rounded-lg space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input value={item.degree || ''} onChange={(e)=>{
                        const v=[...educationData]; v[idx]={...v[idx], degree:e.target.value}; setEducationData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Degree" />
                      <Input value={item.institution || ''} onChange={(e)=>{
                        const v=[...educationData]; v[idx]={...v[idx], institution:e.target.value}; setEducationData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Institution" />
                      <Input value={item.period || ''} onChange={(e)=>{
                        const v=[...educationData]; v[idx]={...v[idx], period:e.target.value}; setEducationData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Period" />
                      <Input value={item.gpa || ''} onChange={(e)=>{
                        const v=[...educationData]; v[idx]={...v[idx], gpa:e.target.value}; setEducationData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="GPA" />
                </div>
                    {isEditing && (
                      <Button variant="ghost" className="text-red-400" onClick={()=>{
                        setEducationData(educationData.filter((_,i)=>i!==idx));
                      }}>Remove</Button>
                    )}
                </div>
                ))}
                {isEditing && (
                  <Button onClick={()=> setEducationData([...(educationData||[]), { degree:'', institution:'', period:'', gpa:'' }])} className="bg-gradient-to-r from-accent to-accent/80">
                    <Plus className="w-4 h-4 mr-2" /> Add Education
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Certifications Tab */}
          <TabsContent value="certifications" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">Certifications</CardTitle>
                <CardDescription>Manage your certifications</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {certificationsData.map((item, idx) => (
                  <div key={idx} className="p-4 border border-gray-700 rounded-lg space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input value={item.name || ''} onChange={(e)=>{
                        const v=[...certificationsData]; v[idx]={...v[idx], name:e.target.value}; setCertificationsData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Name" />
                      <Input value={item.issuer || ''} onChange={(e)=>{
                        const v=[...certificationsData]; v[idx]={...v[idx], issuer:e.target.value}; setCertificationsData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Issuer" />
                      <Input value={item.date || ''} onChange={(e)=>{
                        const v=[...certificationsData]; v[idx]={...v[idx], date:e.target.value}; setCertificationsData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Date" />
                      <Input value={item.credential_id || ''} onChange={(e)=>{
                        const v=[...certificationsData]; v[idx]={...v[idx], credential_id:e.target.value}; setCertificationsData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Credential ID" />
                  </div>
                    {isEditing && (
                      <Button variant="ghost" className="text-red-400" onClick={()=>{
                        setCertificationsData(certificationsData.filter((_,i)=>i!==idx));
                      }}>Remove</Button>
                    )}
                  </div>
                ))}
                {isEditing && (
                  <Button onClick={()=> setCertificationsData([...(certificationsData||[]), { name:'', issuer:'', date:'', credential_id:'' }])} className="bg-gradient-to-r from-accent to-accent/80">
                    <Plus className="w-4 h-4 mr-2" /> Add Certification
                  </Button>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Services Tab */}
          <TabsContent value="services" className="space-y-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-accent">Services</CardTitle>
                <CardDescription>Manage services offered</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {servicesData.map((item, idx) => (
                  <div key={idx} className="p-4 border border-gray-700 rounded-lg space-y-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <Input value={item.title || ''} onChange={(e)=>{
                        const v=[...servicesData]; v[idx]={...v[idx], title:e.target.value}; setServicesData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Title" />
                      <Input value={item.price || ''} onChange={(e)=>{
                        const v=[...servicesData]; v[idx]={...v[idx], price:e.target.value}; setServicesData(v);
                      }} disabled={!isEditing} className="bg-gray-700 border-gray-600" placeholder="Price" />
                </div>
                    <Textarea value={item.description || ''} onChange={(e)=>{
                      const v=[...servicesData]; v[idx]={...v[idx], description:e.target.value}; setServicesData(v);
                    }} disabled={!isEditing} rows={3} className="bg-gray-700 border-gray-600" placeholder="Description" />
                {isEditing && (
                      <Button variant="ghost" className="text-red-400" onClick={()=>{
                        setServicesData(servicesData.filter((_,i)=>i!==idx));
                      }}>Remove</Button>
                    )}
                  </div>
                ))}
                {isEditing && (
                  <Button onClick={()=> setServicesData([...(servicesData||[]), { title:'', description:'', price:'' }])} className="bg-gradient-to-r from-accent to-accent/80">
                    <Plus className="w-4 h-4 mr-2" /> Add Service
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