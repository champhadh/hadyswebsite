import React from "react";
import Navbar from "../src/app/components/Navbar";
import Footer from "../src/app/components/Footer";
import ProjectsSection from "../src/app/components/ProjectsSection";

const ProjectsPage = () => {
  return (
    <main className="min-h-screen bg-hacker-bg">
      <div className="max-w-xl mx-auto px-6 py-16 sm:py-24">
        <Navbar active="projects" />
        <ProjectsSection />
        <Footer />
      </div>
    </main>
  );
};

export default ProjectsPage;
