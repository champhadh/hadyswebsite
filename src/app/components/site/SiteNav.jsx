import Link from "next/link";
import React from "react";

const items = [
  { label: "home", href: "/" },
  { label: "projects", href: "/projects" },
  { label: "experience", href: "/experience" },
];

const SiteNav = ({ active }) => (
  <nav className="flex items-center gap-5 pt-10 text-[15px]">
    {items.map((item, i) => (
      <React.Fragment key={item.label}>
        {i > 0 && <span aria-hidden className="text-white/25">/</span>}
        <Link
          href={item.href}
          aria-current={active === item.label ? "page" : undefined}
          className={
            active === item.label
              ? "text-white"
              : "text-white/55 transition-colors hover:text-white"
          }
        >
          {item.label}
        </Link>
      </React.Fragment>
    ))}
  </nav>
);

export default SiteNav;
