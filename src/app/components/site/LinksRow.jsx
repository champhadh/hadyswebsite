import React from "react";

const icon = "h-[17px] w-[17px] shrink-0 text-white/55";

const links = [
  {
    label: "resume",
    href: "/images/Hady_Wehbe_Resume.pdf",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={icon}>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </svg>
    ),
  },
  {
    label: "github",
    href: "https://github.com/champhadh",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={icon}>
        <path d="m8 9-4 3 4 3M16 9l4 3-4 3M13.5 6l-3 12" />
      </svg>
    ),
  },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/hady-wehbe-bab11b197",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={icon}>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
      </svg>
    ),
  },
  {
    label: "email",
    href: "mailto:hadywehbi@gmail.com",
    svg: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={icon}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
  },
];

const LinksRow = ({ className = "" }) => (
  <div className={`flex flex-wrap gap-x-7 gap-y-3 text-[17px] ${className}`}>
    {links.map((l) => (
      <a
        key={l.label}
        href={l.href}
        target={l.href.startsWith("mailto") ? undefined : "_blank"}
        className="flex items-center gap-2 text-white/90 underline decoration-white/35 underline-offset-[6px] transition-colors hover:decoration-white"
      >
        {l.svg}
        {l.label}
      </a>
    ))}
  </div>
);

export default LinksRow;
