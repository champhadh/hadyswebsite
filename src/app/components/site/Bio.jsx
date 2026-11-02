"use client";
import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";

const galleries = {
  cooking: Array.from({ length: 30 }, (_, i) => `/images/foodimg/food${i + 1}.jpg`),
  "the gym": Array.from({ length: 6 }, (_, i) => `/images/fitnessimg/fitness${i + 1}.jpg`),
  fashion: [1, 2, 4, 5, 6, 7, 8, 9, 10].map((n) => `/images/fashionimg/fit${n}.jpg`),
};

const Logo = ({ src, alt = "" }) => (
  <Image
    src={src}
    alt={alt}
    width={20}
    height={20}
    className="mr-[0.3em] inline-block h-[1.05em] w-[1.05em] -translate-y-[0.1em] rounded-[4px] bg-white object-contain p-[1px] align-middle"
  />
);

const A = ({ href, children }) => (
  <a
    href={href}
    target="_blank"
    className="underline decoration-white/35 underline-offset-[5px] hover:decoration-white"
  >
    {children}
  </a>
);

const Bio = () => {
  const [open, setOpen] = useState(null); // { key, i }

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d) =>
      setOpen((o) => {
        if (!o) return o;
        const n = galleries[o.key].length;
        return { ...o, i: (o.i + d + n) % n };
      }),
    []
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close, step]);

  const Hobby = ({ k }) => (
    <button
      type="button"
      onClick={() => setOpen({ key: k, i: 0 })}
      className="underline decoration-white/35 decoration-dotted underline-offset-[5px] hover:decoration-white"
    >
      {k}
    </button>
  );

  return (
    <>
      <div className="max-w-[34rem] space-y-6 text-[19px] leading-[1.7] text-white/85 sm:text-[20px]">
        <p>
          I&apos;m a computer science grad from{" "}
          <span className="whitespace-nowrap"><Logo src="/images/Laurier_univ_ca_seal.png" /><A href="https://www.wlu.ca">Wilfrid Laurier</A></span>{" "}
          <A href="https://www.wlu.ca">University</A> who builds full
          stack products end to end. I shipped{" "}
          <span className="whitespace-nowrap"><Logo src="/images/cramyai.png" /><A href="https://cramyai.com">CramyAI</A></span>, an AI study app, to the App Store
          and I&apos;m now rebuilding it. I also run{" "}
          <span className="whitespace-nowrap"><Logo src="/images/premoss-icon.png" /><A href="https://premoss.com">PreMoss</A></span>, an ecommerce platform with real
          sales.
        </p>
        <p>
          At{" "}
          <span className="whitespace-nowrap"><Logo src="/images/clipstar-icon.png" />Clipstar</span>{" "}
          I redesigned the whole platform, from the public site to the creator
          and admin dashboards, and built automated PayPal and USDC payouts,
          Instagram, TikTok, and YouTube metric integrations, and email
          notifications. It has tracked 28M+ views across 2,300+ clips. Before that, I automated security log
          review at{" "}
          <span className="whitespace-nowrap"><Logo src="/images/company.png" />Zartek</span> Global Network.
        </p>
        <p>
          Outside of that: <Hobby k="cooking" /> + <Hobby k="the gym" /> +{" "}
          <Hobby k="fashion" />.
        </p>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${open.key} photos`}
          onClick={close}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-6"
        >
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-4 h-10 w-10 rounded-full border border-white/25 text-white hover:bg-white/10"
          >
            ‹
          </button>
          <figure onClick={(e) => e.stopPropagation()} className="max-w-[min(90vw,720px)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={galleries[open.key][open.i]}
              alt={`${open.key} photo ${open.i + 1}`}
              className="max-h-[78vh] w-auto rounded-lg"
            />
            <figcaption className="mt-3 flex justify-between text-sm text-white/70">
              <span>{open.key}</span>
              <span>
                {open.i + 1} / {galleries[open.key].length}
              </span>
            </figcaption>
          </figure>
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-4 h-10 w-10 rounded-full border border-white/25 text-white hover:bg-white/10"
          >
            ›
          </button>
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute right-4 top-4 h-10 w-10 rounded-full border border-white/25 text-white hover:bg-white/10"
          >
            ✕
          </button>
        </div>
      )}
    </>
  );
};

export default Bio;
