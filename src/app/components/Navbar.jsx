"use client";
import Link from "next/link";
import React from "react";
import { posts } from "../data";

const navLinks = [
  { title: "home", path: "/" },
  { title: "blog", path: "/blog" },
  { title: "experience", path: "/experience" },
  { title: "projects", path: "/projects" },
];

const Navbar = ({ active = "home" }) => {
  return (
    <nav className="flex flex-wrap justify-center gap-2 mb-16 text-sm">
      {navLinks
        .filter((link) => link.title !== "blog" || posts.length > 0)
        .map((link) => (
        <Link
          key={link.title}
          href={link.path}
          style={active === link.title ? { viewTransitionName: "nav-pill" } : undefined}
          className={`px-3 py-1.5 rounded transition-colors ${
            active === link.title
              ? "border border-white/40 text-white"
              : "text-hacker-muted hover:text-white"
          }`}
        >
          {link.title}
        </Link>
      ))}
    </nav>
  );
};

export default Navbar;
