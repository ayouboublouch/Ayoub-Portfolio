'use client';

import { usePortfolio } from "@/contexts/PortfolioContext";
import Photo from "@/components/Photo";
import Socials from "@/components/Socials";
import ProjectsSection from "@/components/ProjectsSection";
import SkillsSection from "@/components/SkillsSection";
import { Button } from "@/components/ui/button";
import {FiDownload} from "react-icons/fi"

const home = () => {
  const { profileData, loading } = usePortfolio();

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
          <p className="text-gray-400">Loading portfolio...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full">
      {/* Hero Section */}
      <section className="h-screen flex items-center">
        <div className="container mx-auto h-full">
          <div className="flex flex-col xl:flex-row items-center justify-between
          xl:pt-8 xl:pb-24">
            <div className="text-center xl:text-left order-2 xl:order-none">
              <span className="text-xl ">Web Developer</span>
              <h1 className="h1 mb-6">Hello I&apos;m<br /> <span className="text-accent">{profileData.name}</span></h1>
              <p className="max-w-[500px] mb-9 text-white/80">{profileData.bio}</p>
              <div className="flex flex-col xl:flex-row items-center gap-8">
                <Button
                  variant="outline"
                  size="lg"
                  className="uppercase flex items-center gap-2"
                  onClick={() => {
                    const link = document.createElement('a');
                    link.href = profileData.resumeFile;
                    link.download = `${profileData.name.replace(' ', '_')}_Resume.pdf`;
                    link.click();
                  }}>
                  <span>Download CV</span>
                  <FiDownload className="text-xl"/>
                </Button>
                <div className="mb-8 xl:mb-0">
                  <Socials 
                    containerStyles="flex gap-6" 
                    iconStyles="w-9 h-9 border border-accent rounded-full flex justify-center items-center text-accent text-base hover:bg-accent hover:text-primary hover:tansition-all duration-500"
                    profileData={profileData}
                  />
                </div>
              </div>
            </div>
            <div className="order-1 xl:order-none mb-8 xl:mb-0">
              <Photo profileImage={profileData.profileImage} />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <SkillsSection />

      {/* Projects Section */}
      <ProjectsSection />

      {/* Hidden Admin Section - Only visible to admin */}
      {/* <section className="py-20 bg-gray-900/30">
        <div className="container mx-auto px-4 text-center">
          <h2 className="h2 mb-8">Manage Your Projects</h2>
          <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
            Use our AI-powered project manager to add and manage your custom projects
          </p>
          <AIProjectManager />
        </div>
      </section> */}
    </div>
  )
}

export default home;