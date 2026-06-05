"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import RobotBuddy from "./RobotBuddy";

const HeroSection = () => {
  const [balls, setBalls] = useState([]);
  const [robotOn, setRobotOn] = useState(false);
  const [robotKey, setRobotKey] = useState(0);

  const launchRobot = () => {
    setRobotOn(true);
    setRobotKey((k) => k + 1);
  };

  const rainSoccer = () => {
    const newBalls = Array.from({ length: 40 }).map((_, i) => ({
      id: Date.now() + i,
      left: Math.random() * 100,
      duration: 2.5 + Math.random() * 2.5,
      delay: Math.random() * 0.8,
      size: 1.25 + Math.random() * 1.75,
    }));
    setBalls(newBalls);
    setTimeout(() => setBalls([]), 6000);
  };

  return (
    <section id="about" className="mb-20">
      {balls.length > 0 && (
        <div className="fixed inset-0 z-50 overflow-hidden pointer-events-none">
          {balls.map((ball) => (
            <span
              key={ball.id}
              className="absolute top-0 animate-fall"
              style={{
                left: `${ball.left}%`,
                fontSize: `${ball.size}rem`,
                animationDuration: `${ball.duration}s`,
                animationDelay: `${ball.delay}s`,
              }}
            >
              ⚽
            </span>
          ))}
        </div>
      )}

      <Image
        src="/images/hero-image.png"
        alt="Hady Wehbe"
        width={144}
        height={144}
        priority
        className="h-36 w-36 rounded-full object-cover object-center border border-white/20 mb-8"
      />

      <h1 className="text-2xl font-semibold text-white mb-5">
        Hi, I&apos;m Hady <span className="text-white">Wehbe</span>{" "}
        <span className="inline-block origin-[70%_70%] animate-wave">👋</span>
      </h1>

      <p className="text-hacker-text leading-relaxed mb-4">
        I&apos;m a Software Developer and Computer Science graduate from Wilfrid
        Laurier University. I design and ship full-stack products with React,
        Next.js, Node.js, and Python — with a strong eye for performance,
        usability, and security. In my free time, I enjoy fitness,{" "}
        <button
          type="button"
          onClick={rainSoccer}
          className="cursor-pointer text-inherit hover:text-white transition-colors"
        >
          soccer
        </button>
        , and exploring{" "}
        <button
          type="button"
          onClick={launchRobot}
          className="cursor-pointer text-inherit hover:text-white transition-colors"
        >
          AI
        </button>
        .
      </p>

      {robotOn && (
        <RobotBuddy key={robotKey} onClose={() => setRobotOn(false)} />
      )}

      <p className="text-hacker-muted text-sm font-mono">
        Open to full stack &amp; software roles ·{" "}
        <Link
          href="/images/Hady_Wehbe_Resume.pdf"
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
