"use client";
import React, { useEffect, useRef, useState } from "react";

const SIZE = 48;
const SPEED = 7;
const MOVE_KEYS = [
  "arrowup",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "w",
  "a",
  "s",
  "d",
];

const RobotBuddy = ({ onClose }) => {
  const [pos, setPos] = useState({ x: -150, y: 0 });
  const [entering, setEntering] = useState(true);
  const posRef = useRef(pos);
  const keys = useRef({});
  const dragging = useRef(false);
  const dragOffset = useRef({ x: 0, y: 0 });

  const setPosBoth = (p) => {
    posRef.current = p;
    setPos(p);
  };

  // Fly in from the left edge to the center.
  useEffect(() => {
    const startY = window.innerHeight / 2 - SIZE / 2;
    setPosBoth({ x: -150, y: startY });
    setEntering(true);
    const t1 = setTimeout(
      () => setPosBoth({ x: window.innerWidth / 2 - SIZE / 2, y: startY }),
      30
    );
    const t2 = setTimeout(() => setEntering(false), 900);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Keyboard control loop.
  useEffect(() => {
    const onKeyDown = (e) => {
      const k = e.key.toLowerCase();
      if (k === "escape") {
        onClose();
        return;
      }
      if (MOVE_KEYS.includes(k)) {
        keys.current[k] = true;
        e.preventDefault();
      }
    };
    const onKeyUp = (e) => {
      keys.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let raf;
    const loop = () => {
      if (!dragging.current) {
        const K = keys.current;
        let { x, y } = posRef.current;
        if (K.arrowleft || K.a) x -= SPEED;
        if (K.arrowright || K.d) x += SPEED;
        if (K.arrowup || K.w) y -= SPEED;
        if (K.arrowdown || K.s) y += SPEED;
        x = Math.max(0, Math.min(window.innerWidth - SIZE, x));
        y = Math.max(0, Math.min(window.innerHeight - SIZE, y));
        if (x !== posRef.current.x || y !== posRef.current.y) {
          setPosBoth({ x, y });
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      keys.current = {};
    };
  }, [onClose]);

  // Mouse drag control.
  useEffect(() => {
    const onMove = (e) => {
      if (!dragging.current) return;
      const x = Math.max(
        0,
        Math.min(window.innerWidth - SIZE, e.clientX - dragOffset.current.x)
      );
      const y = Math.max(
        0,
        Math.min(window.innerHeight - SIZE, e.clientY - dragOffset.current.y)
      );
      setPosBoth({ x, y });
    };
    const onUp = () => {
      dragging.current = false;
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
    };
  }, []);

  const onMouseDown = (e) => {
    dragging.current = true;
    dragOffset.current = {
      x: e.clientX - posRef.current.x,
      y: e.clientY - posRef.current.y,
    };
    e.preventDefault();
  };

  return (
    <div className="fixed inset-0 z-50 pointer-events-none">
      <div className="absolute top-4 left-1/2 -translate-x-1/2 pointer-events-auto flex items-center gap-3 bg-hacker-card border border-hacker-border rounded-full px-4 py-2 font-mono text-xs text-hacker-text shadow-glow">
        <span>🤖 arrow keys / WASD or drag · esc to dismiss</span>
        <button
          onClick={onClose}
          className="text-hacker-muted hover:text-white"
          aria-label="Dismiss robot"
        >
          ✕
        </button>
      </div>

      <div
        onMouseDown={onMouseDown}
        className="absolute pointer-events-auto cursor-grab active:cursor-grabbing select-none"
        style={{
          left: pos.x,
          top: pos.y,
          fontSize: "2.5rem",
          lineHeight: 1,
          transition: entering
            ? "left 0.85s cubic-bezier(0.22,1,0.36,1), top 0.85s cubic-bezier(0.22,1,0.36,1)"
            : "none",
          filter: "drop-shadow(0 0 12px rgba(0,255,136,0.45))",
        }}
      >
        <span className="inline-block animate-bounce">🤖</span>
      </div>
    </div>
  );
};

export default RobotBuddy;
