"use client";
import React from "react";
import Image from "next/image";
import {
  experience,
  productProjects,
  education,
  certifications,
} from "../data";

const Entry = ({ role, company, date, description, href, logo }) => (
  <div className="flex gap-3 -mx-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors">
    {logo && (
      <Image
        src={logo}
        alt={`${company} logo`}
        width={40}
        height={40}
        className="h-10 w-10 rounded object-contain bg-white p-1 shrink-0"
      />
    )}
    <div>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-white hover:underline"
        >
          {role}
          {company && (
            <span className="text-hacker-muted font-normal"> @ {company}</span>
          )}
        </a>
      ) : (
        <p className="font-semibold text-white">
          {role}
          {company && (
            <span className="text-hacker-muted font-normal"> @ {company}</span>
          )}
        </p>
      )}
      {date && (
        <p className="font-mono text-xs text-hacker-muted mt-1">{date}</p>
      )}
      {description && (
        <p className="text-hacker-text text-sm mt-1.5 leading-relaxed">
          {description}
        </p>
      )}
    </div>
  </div>
);

const Experience = () => {
  return (
    <section className="mb-20">
      <h1 className="text-2xl font-semibold text-white mb-4">Experience</h1>
      <p className="text-hacker-text leading-relaxed mb-10">
        A quick overview of where I&apos;ve worked, the products I&apos;ve
        built, and the credentials I&apos;ve earned along the way.
      </p>

      <h2 className="font-mono text-sm text-hacker-muted mb-4">experience</h2>
      <div className="space-y-3">
        {experience.map((item) => (
          <Entry key={item.role + item.company} {...item} />
        ))}
      </div>

      <h2 className="font-mono text-sm text-hacker-muted mb-4 mt-10">
        projects
      </h2>
      <div className="space-y-3">
        {productProjects.map((item) => (
          <Entry key={item.role + item.company} {...item} />
        ))}
      </div>

      <h2 className="font-mono text-sm text-hacker-muted mb-4 mt-10">
        education
      </h2>
      <div className="space-y-3">
        {education.map((item) => (
          <Entry key={item.role} {...item} />
        ))}
      </div>

      <h2 className="font-mono text-sm text-hacker-muted mb-4 mt-10">
        certifications
      </h2>
      <div className="space-y-3">
        {certifications.map((item) => (
          <Entry key={item.role} {...item} />
        ))}
      </div>
    </section>
  );
};

export default Experience;
