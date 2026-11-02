import React from "react";
import Background from "./Background";
import SiteNav from "./SiteNav";
import LinksRow from "./LinksRow";

// Shared frame for every page: background, nav, content, links.
const SiteShell = ({ active, children, footer = true }) => (
  <main className="relative min-h-screen font-sans text-white antialiased">
    <Background />
    <div className="mx-auto max-w-6xl px-6 pb-20">
      <SiteNav active={active} />
      {children}
      {footer && (
        <footer className="mt-20 border-t border-white/10 pt-8">
          <LinksRow />
          <p className="mt-6 text-sm text-white/40">© {new Date().getFullYear()} Hady Wehbe</p>
        </footer>
      )}
    </div>
  </main>
);

export default SiteShell;
