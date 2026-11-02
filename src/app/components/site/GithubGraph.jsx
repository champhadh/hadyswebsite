// Server component: last year of GitHub contributions, GitHub green, refreshed hourly.
const USER = "champhadh";
const COLORS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

async function getContributions() {
  try {
    const res = await fetch(`https://github-contributions-api.jogruber.de/v4/${USER}?y=last`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export default async function GithubGraph() {
  const data = await getContributions();
  if (!data?.contributions?.length) return null;

  const days = data.contributions;
  const pad = new Date(days[0].date + "T00:00:00Z").getUTCDay();
  const cells = [...Array(pad).fill(null), ...days];
  const weeks = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  const total = data.total?.lastYear ?? days.reduce((n, d) => n + d.count, 0);

  const cols = { gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` };

  return (
    <a
      href={`https://github.com/${USER}`}
      target="_blank"
      className="group block"
      aria-label={`${total} GitHub contributions in the past year`}
    >
      <div className="mb-3 flex items-baseline justify-between text-[15px]">
        <span className="text-white/90 underline-offset-4 group-hover:underline">GitHub</span>
        <span className="text-white/60">{total} contributions, past year</span>
      </div>
      <div className="grid gap-[3px]" style={cols}>
        {weeks.map((week, w) => (
          <div key={w} className="grid gap-[3px]">
            {Array.from({ length: 7 }, (_, i) => week[i]).map((d, i) => (
              <span
                key={i}
                title={d ? `${d.count} contribution${d.count === 1 ? "" : "s"} on ${d.date}` : undefined}
                className="block aspect-square w-full rounded-[2px]"
                style={{ background: d ? COLORS[d.level] : "transparent" }}
              />
            ))}
          </div>
        ))}
      </div>
    </a>
  );
}
