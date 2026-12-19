import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const OUT_DIR = path.join(ROOT, "assets", "generated");
const LOGIN = process.env.GITHUB_LOGIN || process.env.GITHUB_REPOSITORY_OWNER || "dreamnight16";
const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;

if (!token) {
  console.error("Missing GITHUB_TOKEN / GH_TOKEN");
  process.exit(1);
}

const to = new Date();
to.setUTCHours(23, 59, 59, 999);
const from = new Date(to);
from.setUTCDate(from.getUTCDate() - 364);
from.setUTCHours(0, 0, 0, 0);

const query = `query($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar {
        totalContributions
        weeks {
          contributionDays {
            date
            contributionCount
          }
        }
      }
    }
  }
}`;

const res = await fetch("https://api.github.com/graphql", {
  method: "POST",
  headers: {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
    "User-Agent": "dreamnight-profile-activity",
  },
  body: JSON.stringify({ query, variables: { login: LOGIN, from: from.toISOString(), to: to.toISOString() } }),
});

if (!res.ok) {
  console.error(`GitHub API ${res.status}: ${(await res.text()).slice(0, 400)}`);
  process.exit(1);
}
const payload = await res.json();
if (payload.errors?.length) {
  console.error(JSON.stringify(payload.errors).slice(0, 600));
  process.exit(1);
}
const calendar = payload.data?.user?.contributionsCollection?.contributionCalendar;
if (!calendar) {
  console.error("No contribution calendar in response");
  process.exit(1);
}

const weeks = calendar.weeks.slice(-53).map((week) => week.contributionDays.map((d) => ({ date: d.date, count: d.contributionCount })));
const days = weeks.flat().sort((a, b) => a.date.localeCompare(b.date));
const total = calendar.totalContributions;
const last30 = days.slice(-30);
const max30 = Math.max(1, ...last30.map((d) => d.count));
const nonZero = days.map((d) => d.count).filter((n) => n > 0).sort((a, b) => a - b);
const q = (p) => nonZero.length ? nonZero[Math.min(nonZero.length - 1, Math.floor(nonZero.length * p))] : 0;
const thresholds = [q(0.25), q(0.5), q(0.75)];

function level(count) {
  if (!count) return 0;
  if (count <= thresholds[0]) return 1;
  if (count <= thresholds[1]) return 2;
  if (count <= thresholds[2]) return 3;
  return 4;
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function render(theme) {
  const T = theme === "dark"
    ? {
        bg: "#13171a", body: "#13171a", panel: "#0f0f10", header: "#1d1f20", border: "#2c3338",
        ink: "#f0f0f0", muted: "#8d9398", soft: "#1d2327", accent: "#18d1ff", pink: "#ff7eb6",
        pinkSoft: "#4a2c3a", yellow: "#ffd800", levels: ["#1b2024", "#4a2c3a", "#7a3d58", "#bf5a86", "#ff8fbd"],
      }
    : {
        bg: "#ffffff", body: "#ffffff", panel: "#f5f5f5", header: "#1d1f20", border: "#d9dbdc",
        ink: "#1d1f20", muted: "#5d6469", soft: "#eceeef", accent: "#0098dc", pink: "#ff5c9a",
        pinkSoft: "#ffd7e5", yellow: "#ffd800", levels: ["#ebedf0", "#ffd7e5", "#ffaad1", "#ff6ea9", "#e43f7e"],
      };
  const W = 1000, H = 336;
  let s = "";
  s += `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(LOGIN)} 的过去一年 GitHub 贡献活跃图">\n`;
  s += `<rect width="${W}" height="${H}" fill="${T.bg}" stroke="${T.border}"/>`;
  // header
  s += `<rect width="${W}" height="34" fill="${T.header}"/>`;
  s += `<rect x="16" y="9" width="16" height="16" fill="none" stroke="#f5f5f5" stroke-width="2"/>`;
  s += `<rect x="22" y="12" width="3" height="10" fill="${T.accent}"/>`;
  s += `<text x="42" y="22" fill="#f5f5f5" font-family="'Segoe UI', 'Noto Sans SC', Arial, sans-serif" font-size="13" font-weight="800" letter-spacing="1.4">DREAMNIGHT // ACTIVITY</text>`;
  s += `<text x="984" y="21" text-anchor="end" fill="#9aa2a8" font-family="Consolas, 'SFMono-Regular', monospace" font-size="10" letter-spacing="1.2">PUBLIC CONTRIBUTIONS</text>`;
  s += `<rect x="0" y="34" width="170" height="2" fill="${T.pink}"/><rect x="170" y="34" width="${W - 170}" height="2" fill="${T.accent}"/>`;
  // left total panel
  s += `<rect x="14" y="50" width="212" height="118" fill="${T.panel}"/>`;
  s += `<rect x="14" y="50" width="4" height="118" fill="${T.pink}"/>`;
  s += `<text x="30" y="72" fill="${T.muted}" font-family="'Noto Sans SC', 'Microsoft YaHei', sans-serif" font-size="12">过去一年</text>`;
  s += `<text x="30" y="116" fill="${T.ink}" font-family="'Segoe UI', Arial, sans-serif" font-size="48" font-weight="800" letter-spacing="-1">${total.toLocaleString("en-US")}</text>`;
  s += `<text x="30" y="136" fill="${T.muted}" font-family="'Noto Sans SC', 'Microsoft YaHei', sans-serif" font-size="11">次公开贡献</text>`;
  s += `<text x="30" y="156" fill="${T.muted}" font-family="Consolas, monospace" font-size="10">${days[0].date} → ${days[days.length - 1].date}</text>`;
  // legend
  s += `<text x="14" y="190" fill="${T.muted}" font-family="'Noto Sans SC', sans-serif" font-size="11">少</text>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${36 + i * 15}" y="181" width="11" height="11" fill="${T.levels[i]}"/>`;
  s += `<text x="118" y="190" fill="${T.muted}" font-family="'Noto Sans SC', sans-serif" font-size="11">多</text>`;
  // heatmap grid
  const gx = 250, gy = 62, cell = 12, gap = 2;
  let lastMonth = "";
  for (let w = 0; w < weeks.length; w++) {
    const week = weeks[w];
    if (week[0]) {
      const m = week[0].date.slice(5, 7).replace(/^0/, "") + "月";
      if (m !== lastMonth) {
        s += `<text x="${gx + w * (cell + gap)}" y="54" fill="${T.muted}" font-family="'Noto Sans SC', sans-serif" font-size="9">${m}</text>`;
        lastMonth = m;
      }
    }
    for (let d = 0; d < week.length; d++) {
      const day = week[d];
      const x = gx + w * (cell + gap), y = gy + d * (cell + gap);
      s += `<rect x="${x}" y="${y}" width="${cell}" height="${cell}" fill="${T.levels[level(day.count)]}"><title>${day.date}: ${day.count}</title></rect>`;
    }
  }
  // 30 day bars panel
  s += `<line x1="14" y1="202" x2="986" y2="202" stroke="${T.border}"/>`;
  s += `<text x="14" y="222" fill="${T.muted}" font-family="'Noto Sans SC', sans-serif" font-size="12">近 30 天</text>`;
  s += `<text x="14" y="238" fill="${T.muted}" font-family="Consolas, monospace" font-size="9" letter-spacing="1">DAILY</text>`;
  const bx = 250, bw = 740, base = 294, chartH = 72;
  const slot = bw / 30;
  const barW = Math.max(8, slot - 5);
  for (let i = 0; i < last30.length; i++) {
    const day = last30[i];
    const d = new Date(day.date + "T00:00:00Z");
    const weekend = d.getUTCDay() === 0 || d.getUTCDay() === 6;
    const h = day.count ? Math.max(3, Math.round((day.count / max30) * chartH)) : 2;
    const x = bx + i * slot;
    s += `<rect x="${x.toFixed(1)}" y="${base - h}" width="${barW.toFixed(1)}" height="${h}" fill="${day.count ? (weekend ? T.pink : T.accent) : T.soft}"><title>${day.date}: ${day.count}</title></rect>`;
  }
  s += `<line x1="${bx}" y1="${base + 1}" x2="${bx + bw}" y2="${base + 1}" stroke="${T.border}"/>`;
  s += `<text x="${bx}" y="316" fill="${T.muted}" font-family="Consolas, monospace" font-size="10">${last30[0].date}</text>`;
  s += `<text x="${bx + bw}" y="316" text-anchor="end" fill="${T.muted}" font-family="Consolas, monospace" font-size="10">${last30[last30.length - 1].date}</text>`;
  s += `<text x="14" y="316" fill="${T.muted}" font-family="Consolas, monospace" font-size="10">UPDATED ${days[days.length - 1].date} · PUBLIC DATA</text>`;
  s += `<circle cx="974" cy="222" r="4" fill="${T.pink}"/><text x="964" y="226" text-anchor="end" fill="${T.muted}" font-family="'Noto Sans SC', sans-serif" font-size="10">周末</text>`;
  s += `<circle cx="904" cy="222" r="4" fill="${T.accent}"/><text x="894" y="226" text-anchor="end" fill="${T.muted}" font-family="'Noto Sans SC', sans-serif" font-size="10">工作日</text>`;
  s += "</svg>";
  return s;
}

await mkdir(OUT_DIR, { recursive: true });
for (const theme of ["light", "dark"]) {
  const file = path.join(OUT_DIR, `activity-${theme}.svg`);
  await writeFile(file, render(theme), "utf8");
  console.log(`wrote ${path.relative(ROOT, file)} (${total} contributions, ${days[0].date} → ${days[days.length - 1].date})`);
}
