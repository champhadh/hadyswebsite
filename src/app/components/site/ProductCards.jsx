import React from "react";
import Image from "next/image";
import { featured } from "../../data";

// Compact list of shipped products, embedded in the page (no boxes).
const ProductCards = () => (
  <div>
    <p className="mb-3 text-sm text-white/45">Things I&apos;ve shipped</p>
    <ul className="divide-y divide-white/10 border-t border-white/10">
      {featured.slice(0, 2).map((p) => (
        <li key={p.title} className="py-4">
          <a href={p.links[0].href} target="_blank" className="group flex gap-3">
            <Image
              src={p.logo}
              alt=""
              width={32}
              height={32}
              className="mt-0.5 h-8 w-8 shrink-0 rounded-lg bg-white object-contain p-1"
            />
            <div className="min-w-0">
              <p className="font-semibold leading-tight text-white underline decoration-white/0 underline-offset-4 group-hover:decoration-white/60">
                {p.title}
              </p>
              <p className="mt-0.5 text-[13px] text-white/55">{p.metric}</p>
              <p className="mt-2 text-sm leading-relaxed text-white/75">{p.description}</p>
              <p className="mt-1.5 text-xs text-white/40">{p.tech.split(" · ").join(", ")}</p>
            </div>
          </a>
        </li>
      ))}
    </ul>
  </div>
);

export default ProductCards;
