"use client";
import React, { useEffect, useRef } from "react";

// An original blocky figure of Hady drawn in coloured characters. He spins for a
// moment, then a laptop pops up, the lid opens, and he starts typing while the
// view swings between his front and an over-the-shoulder look at the screen.
// Drag to turn him yourself.

const HOODIE = "#7a889e";
const SKIN = "#d9a07c";
const STATIC_BOXES = [
  // [x0, x1, y0, y1, z0, z1, colour]
  [-3.0, -0.3, 0, 1.3, -1.6, 2.3, "#f2f2f2"], // shoes
  [0.3, 3.0, 0, 1.3, -1.6, 2.3, "#f2f2f2"],
  [-3.0, -0.3, 1.3, 8, -1.5, 1.5, "#4f7fd6"], // jeans
  [0.3, 3.0, 1.3, 8, -1.5, 1.5, "#4f7fd6"],
  [-4.0, 4.0, 8, 16, -2.1, 2.1, HOODIE], // hoodie
  [-4.2, 4.2, 7.6, 8.6, -2.2, 2.2, "#647186"], // hem
  [-1.6, 1.6, 9.5, 12, 2.0, 2.3, "#8e9bb0"], // pocket
  [-3.4, 3.4, 15.4, 16.6, -2.6, 1.2, "#647186"], // hood collar
  [-1.1, 1.1, 16, 17, -1.1, 1.1, SKIN], // neck
  [-3.0, 3.0, 17, 23, -2.6, 2.6, "#e2ad88"], // head
  [-1.9, -0.8, 19.6, 20.4, 2.55, 2.75, "#1b1b1b"], // eyes
  [0.8, 1.9, 19.6, 20.4, 2.55, 2.75, "#1b1b1b"],
  [-2.1, -0.6, 20.9, 21.3, 2.55, 2.75, "#3a2418"], // brows
  [0.6, 2.1, 20.9, 21.3, 2.55, 2.75, "#3a2418"],
  [-0.9, 0.9, 18.1, 18.5, 2.55, 2.75, "#9c5a4a"], // mouth
  [-3.5, 3.5, 22.4, 25.4, -3.1, 3.0, "#7c5137"], // curly hair
  [-3.5, 3.5, 19, 22.6, -3.1, -1.8, "#7c5137"],
  [-2.6, -0.2, 25.2, 26.2, -2.2, 2.4, "#8a5c40"],
  [0.4, 2.8, 25.2, 26.0, -2.6, 1.8, "#8a5c40"],
  [-3.7, 3.7, 25.6, 26.4, -0.5, 0.5, "#d4d4d4"], // headphone band
  [-4.3, -3.0, 18.2, 21.6, -1.4, 1.4, "#ececec"], // ear cups
  [3.0, 4.3, 18.2, 21.6, -1.4, 1.4, "#ececec"],
];
// Arms hang from a shoulder pivot and swing forward to type.
const ARM_BOXES = [
  [4.0, 5.7, 9, 15.6, -1.4, 1.4, HOODIE],
  [4.1, 5.6, 7.6, 9, -1.2, 1.2, SKIN],
];
const PIVOT = { y: 15.2, z: 0 };

// Laptop (generic silver, no logo).
const LAP = { x0: -4.2, x1: 4.2, y0: 10.3, y1: 10.75, z0: 3.4, z1: 8.9 };
const HINGE = { y: LAP.y1, z: LAP.z1 };
const LID_H = 5.8;
const SILVER = [201, 204, 209];

const CODE_COLORS = [
  [126, 231, 135],
  [121, 192, 255],
  [255, 123, 114],
  [210, 168, 255],
  [230, 237, 243],
];
const hash = (n) => {
  const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const RAMP = ".:-=+x*#%@";
const STEP = 0.2;
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

const sampleBox = ([x0, x1, y0, y1, z0, z1, h], out, step = STEP) => {
  const c = typeof h === "string" ? hex(h) : h;
  const add = (x, y, z, nx, ny, nz) => out.push([x, y, z, nx, ny, nz, c]);
  for (let a = x0; a <= x1 + 1e-6; a += step)
    for (let b = y0; b <= y1 + 1e-6; b += step) {
      add(a, b, z1, 0, 0, 1);
      add(a, b, z0, 0, 0, -1);
    }
  for (let a = z0; a <= z1 + 1e-6; a += step)
    for (let b = y0; b <= y1 + 1e-6; b += step) {
      add(x1, b, a, 1, 0, 0);
      add(x0, b, a, -1, 0, 0);
    }
  for (let a = x0; a <= x1 + 1e-6; a += step)
    for (let b = z0; b <= z1 + 1e-6; b += step) {
      add(a, y1, b, 0, 1, 0);
      add(a, y0, b, 0, -1, 0);
    }
};

const buildModel = () => {
  const body = [];
  STATIC_BOXES.forEach((b) => sampleBox(b, body));
  const right = [];
  ARM_BOXES.forEach((b) => sampleBox(b, right));
  const left = right.map(([x, y, z, nx, ny, nz, c]) => [-x, y, z, -nx, ny, nz, c]);

  // Laptop base, with a darker keyboard area on top.
  const base = [];
  sampleBox([LAP.x0, LAP.x1, LAP.y0, LAP.y1, LAP.z0, LAP.z1, SILVER], base, 0.18);
  base.forEach((p) => {
    const [x, y, z] = p;
    if (y > LAP.y1 - 0.01 && x > -3.7 && x < 3.7 && z > 4.9 && z < 8.4) {
      const key = Math.floor((x + 4) / 0.55) % 2 === 0 && Math.floor(z / 0.5) % 2 === 0;
      p[6] = key ? [70, 74, 82] : [40, 43, 49];
    } else if (y > LAP.y1 - 0.01 && x > -1.3 && x < 1.3 && z > 3.7 && z < 4.6) {
      p[6] = [175, 178, 184]; // trackpad
    }
  });

  // Lid in local coordinates: u across, w up the lid. side 1 = screen, -1 = back.
  const lid = [];
  for (let u = LAP.x0; u <= LAP.x1 + 1e-6; u += 0.16)
    for (let w = 0; w <= LID_H + 1e-6; w += 0.16) {
      lid.push([u, w, 1]);
      lid.push([u, w, -1]);
    }
  return { body, right, left, base, lid };
};

const easeOutBack = (x) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (x) => x * x * (3 - 2 * x);

const VoxelMe = ({ width = 340, height = 470 }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const model = buildModel();
    const W = width;
    const H = height;
    const CW = 4;
    const CH = 6;
    const cols = Math.floor(W / CW);
    const rows = Math.floor(H / CH);
    const dpr = window.devicePixelRatio || 1;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);
    ctx.font = "bold 6.5px ui-monospace, SFMono-Regular, Menlo, monospace";
    ctx.textBaseline = "top";

    const L = (() => {
      const v = [0.45, 0.55, 0.7];
      const l = Math.hypot(...v);
      return v.map((x) => x / l);
    })();
    const scale = (H - 30) / 29;
    const depth = new Float32Array(cols * rows);
    const shade = new Float32Array(cols * rows);
    const color = new Array(cols * rows);
    const glow = new Uint8Array(cols * rows);

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const SPIN_END = 1.4; // exactly one full turn
    const POP_END = 1.85;
    const LID_END = 2.35;
    let start = performance.now();
    let dragOffset = 0;
    let dragging = false;
    let lastX = 0;
    let raf;

    const draw = (t) => {
      // Timeline
      let angle;
      let lap = 0;
      let lidAngle = 0;
      let reach = 0;
      if (reduce) {
        angle = 0.6;
        lap = 1;
        lidAngle = 1.85;
        reach = 1;
      } else if (t < SPIN_END) {
        angle = 0.6 + (t / SPIN_END) * Math.PI * 2;
      } else {
        const spinTo = 0.6 + Math.PI * 2;
        const settle = 0.6 + Math.PI * 2 * Math.ceil((spinTo - 0.6) / (Math.PI * 2));
        const k = smooth(clamp01((t - SPIN_END) / (POP_END - SPIN_END)));
        angle = spinTo + (settle - spinTo) * k;
        lap = easeOutBack(clamp01((t - SPIN_END) / (POP_END - SPIN_END)));
        lidAngle = 1.85 * smooth(clamp01((t - POP_END) / (LID_END - POP_END)));
        reach = smooth(clamp01((t - SPIN_END) / (LID_END - SPIN_END)));
        if (t > LID_END) {
          // Swing slowly between a front view and an over-the-shoulder view.
          const s = t - LID_END;
          angle = settle + 0.9 - 0.9 * Math.cos(s * 0.45);
        }
      }
      angle += dragOffset;

      depth.fill(-1e9);
      glow.fill(0);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      const plot = (x, y, z, nx, ny, nz, c, emissive, cull = true) => {
        const rx = x * cos + z * sin;
        const rz = -x * sin + z * cos;
        const rnx = nx * cos + nz * sin;
        const rnz = -nx * sin + nz * cos;
        if (cull && rnz < -0.2) return;
        const sx = Math.floor((W / 2 + rx * scale) / CW);
        const sy = Math.floor((H - 12 - y * scale) / CH);
        if (sx < 0 || sy < 0 || sx >= cols || sy >= rows) return;
        const k = sy * cols + sx;
        if (rz > depth[k]) {
          depth[k] = rz;
          shade[k] = emissive ? 1 : Math.max(0.2, rnx * L[0] + ny * L[1] + rnz * L[2]);
          color[k] = c;
          glow[k] = emissive ? 1 : 0;
        }
      };

      for (const [x, y, z, nx, ny, nz, c] of model.body) plot(x, y, z, nx, ny, nz, c);

      // Arms: rotate about the shoulder; small alternating taps while typing.
      const typing = !reduce && t > LID_END;
      const armPhi = (side) =>
        reach * 1.1 + (typing ? 0.05 * Math.max(0, Math.sin(t * 14 + (side > 0 ? 0 : Math.PI))) : 0);
      for (const [pts, side] of [
        [model.right, 1],
        [model.left, -1],
      ]) {
        const phi = armPhi(side);
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        for (const [x, y, z, nx, ny, nz, c] of pts) {
          const dy = y - PIVOT.y;
          const dz = z - PIVOT.z;
          const yy = PIVOT.y + dy * cp + dz * sp;
          const zz = PIVOT.z - dy * sp + dz * cp;
          plot(x, yy, zz, nx, ny * cp + nz * sp, -ny * sp + nz * cp, c);
        }
      }

      // Laptop pops up from its centre, then the lid opens.
      if (lap > 0.01) {
        const cx = 0;
        const cy = (LAP.y0 + LAP.y1) / 2;
        const cz = (LAP.z0 + LAP.z1) / 2;
        const S = (x, y, z) => [cx + (x - cx) * lap, cy + (y - cy) * lap, cz + (z - cz) * lap];
        for (const [x, y, z, nx, ny, nz, c] of model.base) {
          const [a, b, d] = S(x, y, z);
          plot(a, b, d, nx, ny, nz, c);
        }
        const st = Math.sin(lidAngle);
        const ct = Math.cos(lidAngle);
        const n = [0, -ct, -st]; // screen-facing normal
        const scroll = t * 1.4;
        for (const [u, w, side] of model.lid) {
          const off = 0.12 * side;
          const y = HINGE.y + w * st + n[1] * off + 0.05;
          const z = HINGE.z - w * ct + n[2] * off;
          const [a, b, d] = S(u, y, z);
          if (side < 0) {
            plot(a, b, d, 0, -n[1], -n[2], SILVER, false, false);
            continue;
          }
          // Screen pixels: bezel, then scrolling lines of colour-coded code.
          let c = [12, 15, 21];
          const edge = u < LAP.x0 + 0.35 || u > LAP.x1 - 0.35 || w < 0.35 || w > LID_H - 0.3;
          if (edge) c = [24, 24, 28];
          else if (lidAngle > 0.6) {
            const v = LID_H - 0.3 - w + scroll;
            const line = Math.floor(v / 0.42);
            if (v / 0.42 - line < 0.62) {
              const indent = Math.floor(hash(line) * 3) * 0.55;
              const len = 1.2 + hash(line + 7.3) * 5.2;
              const u0 = LAP.x0 + 0.6 + indent;
              if (u >= u0 && u <= u0 + len) c = CODE_COLORS[Math.floor(hash(line + 3.1) * CODE_COLORS.length)];
            }
          }
          plot(a, b, d, n[0], n[1], n[2], c, !edge, false);
        }
      }

      ctx.clearRect(0, 0, W, H);
      for (let k = 0; k < depth.length; k++) {
        if (depth[k] === -1e9) continue;
        const s = Math.min(1, shade[k]);
        const c = color[k];
        const f = glow[k] ? 1.05 : 0.72 + 0.55 * s;
        ctx.fillStyle = `rgb(${Math.min(255, c[0] * f)},${Math.min(255, c[1] * f)},${Math.min(255, c[2] * f)})`;
        const ch = glow[k] ? (c[0] + c[1] + c[2] > 100 ? "#" : ".") : RAMP[Math.min(RAMP.length - 1, Math.floor(s * RAMP.length))];
        ctx.fillText(ch, (k % cols) * CW, Math.floor(k / cols) * CH);
      }
    };

    const tick = (now) => {
      draw((now - start) / 1000);
      raf = requestAnimationFrame(tick);
    };
    if (reduce) draw(0);
    else raf = requestAnimationFrame(tick);

    const down = (e) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e) => {
      if (!dragging) return;
      dragOffset += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
      if (reduce) draw(0);
    };
    const up = () => {
      dragging = false;
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
    };
  }, [width, height]);

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="A blocky figure of Hady, drawn in coloured characters, opening a laptop and typing code"
      style={{ width, height }}
      className="cursor-grab touch-none active:cursor-grabbing"
    />
  );
};

export default VoxelMe;
