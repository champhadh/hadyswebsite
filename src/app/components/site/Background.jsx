// Pure black page with a faint field of terminal characters.
// Generated once with a fixed seed so every page renders the same pattern on the
// server, which keeps it steady while moving between pages.
const CLUSTERS = ["0", "o", "#", "*", "+"];
const COLS = 170;
const ROWS = 80;

const pattern = (() => {
  let seed = 11;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  const lines = [];
  for (let r = 0; r < ROWS; r++) {
    let line = "";
    for (let c = 0; c < COLS; c++) {
      const patch = Math.sin(c * 0.21 + r * 0.13) + Math.cos(c * 0.07 - r * 0.29);
      let ch = " ";
      if (patch > -0.35 && rand() < 0.82) {
        ch = CLUSTERS[Math.floor(((patch + 2) * 1.3 + c * 0.05) % CLUSTERS.length)];
      } else if (rand() < 0.08) {
        ch = "·";
      }
      line += ch + " ";
    }
    lines.push(line);
  }
  return lines.join("\n");
})();

const Background = () => (
  <div
    aria-hidden
    className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-black"
    style={{ viewTransitionName: "site-bg" }}
  >
    <pre
      className="absolute -left-2 -top-1 m-0 font-mono text-[12px] leading-[21px] text-white/[0.075]"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, #000 0%, #000 60%, rgba(0,0,0,0.35) 100%)",
        maskImage: "linear-gradient(to bottom, #000 0%, #000 60%, rgba(0,0,0,0.35) 100%)",
      }}
    >
      {pattern}
    </pre>
  </div>
);

export default Background;
