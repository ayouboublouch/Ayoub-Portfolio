'use client';

import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import PropTypes from 'prop-types';

const PortfolioContext = createContext();

export const usePortfolio = () => {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return context;
};

export const PortfolioProvider = ({ children }) => {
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

  const [skillsData, setSkillsData] = useState({});
  const [projectsData, setProjectsData] = useState([]);
  const [settingsData, setSettingsData] = useState({});
  const [loading, setLoading] = useState(true);

  // Load data from API
  const loadData = async () => {
    try {
      setLoading(true);
      
      // Load profile data
      const profileResponse = await fetch('/api/admin/profile');
      if (profileResponse.ok) {
        const profile = await profileResponse.json();
        setProfileData(profile);
      }
      
      // Load skills data
      const skillsResponse = await fetch('/api/admin/skills');
      if (skillsResponse.ok) {
        const skills = await skillsResponse.json();
        setSkillsData(skills);
      }
      
      // Load projects data
      const projectsResponse = await fetch('/api/admin/projects');
      if (projectsResponse.ok) {
        const projects = await projectsResponse.json();
        setProjectsData(projects);
      }
      
      // Load settings data
      const settingsResponse = await fetch('/api/admin/settings');
      if (settingsResponse.ok) {
        const settings = await settingsResponse.json();
        setSettingsData(settings);
      }
      
    } catch (error) {
      console.error('Error loading portfolio data:', error);
    } finally {
      setLoading(false);
    }
  };

  // Update profile data
  const updateProfile = async (newProfileData) => {
    try {
      const response = await fetch('/api/admin/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProfileData)
      });
      
      if (response.ok) {
        setProfileData(newProfileData);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating profile:', error);
      return false;
    }
  };

  // Update skills data
  const updateSkills = async (newSkillsData) => {
    try {
      const response = await fetch('/api/admin/skills', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSkillsData)
      });
      
      if (response.ok) {
        setSkillsData(newSkillsData);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating skills:', error);
      return false;
    }
  };

  // Update projects data
  const updateProjects = async (newProjectsData) => {
    try {
      const response = await fetch('/api/admin/projects', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProjectsData)
      });
      
      if (response.ok) {
        setProjectsData(newProjectsData);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Error updating projects:', error);
      return false;
    }
  };

  // Load data on mount
  useEffect(() => {
    loadData();
  }, []);

  const value = useMemo(() => ({
    profileData,
    skillsData,
    projectsData,
    settingsData,
    loading,
    updateProfile,
    updateSkills,
    updateProjects,
    loadData
  }), [profileData, skillsData, projectsData, settingsData, loading, updateProfile, updateSkills, updateProjects, loadData]);

  return (
    <PortfolioContext.Provider value={value}>
      {children}
    </PortfolioContext.Provider>
  );
};

PortfolioProvider.propTypes = {
  children: PropTypes.node.isRequired
};
