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
    <section id="about" className="mb-6">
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
        I build and ship full stack products. My{" "}
        <button
          type="button"
          onClick={launchRobot}
          className="cursor-pointer text-inherit hover:text-white transition-colors"
        >
          AI
        </button>{" "}
        study app is live on the App Store with 50+ active users, and I run a
        production ecommerce platform with real sales. Computer Science
        graduate from Wilfrid Laurier University (Jun. 2026).
      </p>

      {robotOn && (
        <RobotBuddy key={robotKey} onClose={() => setRobotOn(false)} />
      )}

      <p className="text-hacker-muted text-sm font-mono mb-5">
        Software Engineer · open to startup roles
      </p>

      <div className="flex flex-wrap gap-3 font-mono text-sm">
        <Link
          href="/images/Hady_Wehbe_Resume.pdf"
          target="_blank"
          className="rounded-md bg-white px-4 py-2 font-medium text-black hover:bg-white/85 transition-colors"
        >
          resume
        </Link>
        <Link
          href="mailto:hadywehbi@gmail.com"
          className="rounded-md border border-white/30 px-4 py-2 text-white hover:border-white/60 transition-colors"
        >
          email me
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
