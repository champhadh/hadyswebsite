"use client";
import React from "react";
import Link from "next/link";
import { projects } from "../data";

const ProjectLink = ({ href, label }) => {
  if (!href) return null;
  return (
    <Link
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      className="font-mono text-xs text-hacker-muted hover:text-white transition-colors"
    >
      <span className="text-white">↗</span> {label}
    </Link>
  );
};

const ProjectsSection = ({ heading = true }) => {
  return (
    <section id="projects" className="mb-20">
      {heading && (
        <>
          <h1 className="text-2xl font-semibold text-white mb-4">Projects</h1>
          <p className="text-hacker-text leading-relaxed mb-10">
            A selection of things I&apos;ve built — from web apps to machine
            learning. Each one taught me something new.
          </p>
        </>
      )}

      <div className="space-y-7">
        {projects.map((project) => (
          <div key={project.title}>
            <p className="font-semibold text-white">{project.title}</p>
            <p className="font-mono text-xs text-hacker-muted mt-0.5">
              {project.category}
            </p>
            <p className="text-hacker-text text-sm mt-1.5 leading-relaxed">
              {project.description}
            </p>
            <p className="font-mono text-xs text-hacker-muted mt-1.5">
              {project.tech}
            </p>
            <div className="flex gap-4 mt-2">
              <ProjectLink href={project.gitUrl} label="github" />
              <ProjectLink href={project.previewUrl} label="deployment" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
