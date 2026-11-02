import React from "react";
import Image from "next/image";
import Link from "next/link";
import { featured } from "../data";

const FeaturedProjects = () => {
  return (
    <section>
      <div className="flex items-baseline justify-between mb-5">
        <h2 className="text-xl font-semibold text-white">Things I&apos;ve shipped</h2>
        <Link
          href="/projects"
          className="font-mono text-xs text-hacker-muted hover:text-white transition-colors"
        >
          all projects →
        </Link>
      </div>

      <div className="space-y-4">
        {featured.map((project) => (
          <div
            key={project.title}
            className="rounded-xl border border-white/10 bg-white/[0.03] p-5 hover:border-white/25 transition-colors"
          >
            <div className="flex items-center gap-3">
              {project.logo && (
                <Image
                  src={project.logo}
                  alt=""
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-lg object-cover bg-white/5"
                />
              )}
              <div>
                <p className="font-semibold text-white leading-tight">
                  {project.title}
                </p>
                <p className="font-mono text-xs text-white/80 mt-0.5">
                  {project.metric}
                </p>
              </div>
            </div>
            <p className="text-hacker-text text-sm leading-relaxed mt-3">
              {project.description}
            </p>
            <p className="font-mono text-xs text-hacker-muted mt-2">
              {project.tech}
            </p>
            <div className="flex gap-4 mt-3">
              {project.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  className="font-mono text-xs text-hacker-muted hover:text-white transition-colors"
                >
                  <span className="text-white">↗</span> {link.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturedProjects;
