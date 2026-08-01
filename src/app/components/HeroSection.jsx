"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import RobotBuddy from "./RobotBuddy";

const HeroSection = () => {
  const [robotOn, setRobotOn] = useState(false);
  const [robotKey, setRobotKey] = useState(0);

  const launchRobot = () => {
    setRobotOn(true);
    setRobotKey((k) => k + 1);
  };

  return (
    <section id="about" className="mb-10 lg:mb-16">
      <Image
        src="/images/hero-image.jpg"
        alt="Hady Wehbe"
        width={144}
        height={144}
        priority
        className="h-36 w-36 rounded-2xl object-cover object-center border border-white/20 mb-8"
      />

      <h1 className="text-2xl font-semibold text-white mb-5">
        Hi, I&apos;m Hady <span className="text-white">Wehbe</span>{" "}
        <span className="inline-block origin-[70%_70%] animate-wave">👋</span>
      </h1>

      <p className="text-hacker-text leading-relaxed mb-4">
        I&apos;m a Software and Data Developer and Computer Science graduate
        from Wilfrid Laurier. I&apos;ve shipped a live{" "}
        <button
          type="button"
          onClick={launchRobot}
          className="cursor-pointer text-inherit hover:text-white transition-colors"
        >
          AI
        </button>{" "}
        app to the App Store with real users, and I build full stack products
        with React, Next.js, TypeScript, Python, and SQL, with a strong eye for
        performance, usability, and security. Outside of code, I&apos;m into
        cooking, fitness, the outdoors, fashion, and building passion projects.
      </p>

      {robotOn && (
        <RobotBuddy key={robotKey} onClose={() => setRobotOn(false)} />
      )}

      <p className="text-hacker-muted text-sm font-mono">
        CS GRAD @ WLU | Software + Data Developer ·{" "}
        <Link
          href="/images/Hady_Wehbe_Resume_Portfolio.pdf"
          target="_blank"
          className="text-white hover:underline"
        >
          resume
        </Link>
      </p>
    </section>
  );
};

export default HeroSection;
