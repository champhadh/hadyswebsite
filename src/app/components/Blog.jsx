"use client";
import React from "react";
import Link from "next/link";
import { posts } from "../data";

const Blog = () => {
  return (
    <section className="mb-20">
      <h1 className="text-2xl font-semibold text-white mb-4">Blog</h1>
      <p className="text-hacker-text leading-relaxed mb-10">
        Notes on software engineering, AI automation, full-stack development,
        and security. Feedback is always welcome :)
      </p>

      {posts.length === 0 ? (
        <p className="font-mono text-sm text-hacker-muted">
          No posts yet — coming soon.
        </p>
      ) : (
        <div>
          {posts.map((post) => (
            <Link
              key={post.title}
              href={post.href || "/"}
              className="group flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-6 py-3 border-b border-hacker-border/60"
            >
              <span className="font-mono text-sm text-hacker-muted sm:w-40 shrink-0">
                {post.date}
              </span>
              <span className="text-hacker-text group-hover:text-white transition-colors">
                {post.title}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
};

export default Blog;
