import React from "react";
import Link from "next/link";

const links = [
  { title: "github", href: "https://github.com/champhadh" },
  { title: "linkedin", href: "https://www.linkedin.com/in/hady-wehbe-bab11b197" },
  { title: "email", href: "mailto:hadywehbi@gmail.com" },
];

const Footer = () => {
  return (
    <footer className="mt-16">
      <div className="flex flex-wrap gap-5 mb-4 font-mono text-sm">
        {links.map((link) => (
          <Link
            key={link.title}
            href={link.href}
            target={link.href.startsWith("http") ? "_blank" : undefined}
            className="text-hacker-muted hover:text-white transition-colors"
          >
            <span className="text-white">↗</span> {link.title}
          </Link>
        ))}
      </div>
      <p className="font-mono text-xs text-hacker-muted">
        © {new Date().getFullYear()} Hady Wehbe
      </p>
    </footer>
  );
};

export default Footer;
