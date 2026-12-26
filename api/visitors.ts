const PROJECT_ID = process.env.VERCEL_PROJECT_ID || 'prj_4UA0XllIBMtVHuxbayaIRZyEbSK1';
const TEAM_ID = process.env.VERCEL_TEAM_ID || 'team_UjCLtGxdPVZysbkqoaYwaFNh';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

interface DailyPoint {
  date: string;
  day: string;
  year: number;
  count: number;
}

interface VisitorsPayload {
  live: boolean;
  period: string;
  caption: string;
  footnote: string;
  visitors: number;
  allTimeVisitors: number;
  views: number;
  daily: DailyPoint[];
}

const FALLBACK: VisitorsPayload = {
  live: false,
  period: 'Dec 19–26, 2026',
  caption: 'Snapshot · Dec 19 to Dec 26, 2026 PHT',
  footnote: 'Rolling 7-day Vercel Analytics window.',
  visitors: 27,
  allTimeVisitors: 152,
  views: 140,
  daily: [0, 0, 1, 9, 3, 1, 0, 13].map((count, i) => ({
    date: `Dec ${19 + i}`,
    day: String(19 + i),
    year: 2026,
    count,
  })),
};

function formatPeriod(first: Date, last: Date): string {
  const m1 = MONTHS[first.getUTCMonth()];
  const d1 = first.getUTCDate();
  const y1 = first.getUTCFullYear();
  const m2 = MONTHS[last.getUTCMonth()];
  const d2 = last.getUTCDate();
  const y2 = last.getUTCFullYear();

  if (y1 === y2 && m1 === m2) return `${m1} ${d1}–${d2}, ${y2}`;
  if (y1 === y2) return `${m1} ${d1}–${m2} ${d2}, ${y2}`;
  return `${m1} ${d1}, ${y1}–${m2} ${d2}, ${y2}`;
}

function formatPhtNow(date: Date): string {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Manila',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  }).format(date);
  return `Live · Updated ${parts} PHT`;
}

function jsonResponse(payload: VisitorsPayload, maxAge = 300) {
  return new Response(JSON.stringify(payload), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Cache-Control': `public, s-maxage=${maxAge}, stale-while-revalidate=${maxAge * 2}`,
    },
  });
}

export async function GET() {

  const token = process.env.VERCEL_ACCESS_TOKEN || process.env.VERCEL_API_TOKEN;
  if (!token) {
    return jsonResponse(FALLBACK, 60);
  }

  try {
    const now = new Date();
    const todayUtc = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate()));
    const startUtc = new Date(todayUtc.getTime() - 7 * 86_400_000);
    const untilUtc = new Date(todayUtc.getTime() + 86_400_000);

    const baseParams = new URLSearchParams({
      projectId: PROJECT_ID,
      teamId: TEAM_ID,
      since: startUtc.toISOString(),
      until: untilUtc.toISOString(),
    });

    const aggParams = new URLSearchParams(baseParams);
    aggParams.append('by', 'day');
    aggParams.set('limit', '10');

    const allTimeParams = new URLSearchParams({
      projectId: PROJECT_ID,
      teamId: TEAM_ID,
    });

    const headers = {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
    };

    const [aggRes, countRes, allTimeRes] = await Promise.all([
      fetch(`https://api.vercel.com/v1/query/web-analytics/visits/aggregate?${aggParams}`, { headers }),
      fetch(`https://api.vercel.com/v1/query/web-analytics/visits/count?${baseParams}`, { headers }),
      fetch(`https://api.vercel.com/v1/query/web-analytics/visits/count?${allTimeParams}`, { headers }),
    ]);

    if (!aggRes.ok) {
      return jsonResponse(FALLBACK, 60);
    }

    const aggJson = (await aggRes.json()) as {
      data?: Array<{ timestamp?: string; visitors?: number; pageviews?: number }>;
    };
    const countJson = countRes.ok
      ? ((await countRes.json()) as { data?: { visitors?: number; pageviews?: number } })
      : null;
    const allTimeJson = allTimeRes.ok
      ? ((await allTimeRes.json()) as { data?: { visitors?: number } })
      : null;

    const byDay = new Map<string, { visitors: number; pageviews: number }>();
    for (const row of aggJson.data ?? []) {
      if (!row.timestamp) continue;
      const key = row.timestamp.slice(0, 10);
      byDay.set(key, {
        visitors: Number(row.visitors ?? 0),
        pageviews: Number(row.pageviews ?? 0),
      });
    }

    const daily: DailyPoint[] = [];
    let sumVisitors = 0;
    let sumViews = 0;

    for (let i = 0; i <= 7; i++) {
      const d = new Date(startUtc.getTime() + i * 86_400_000);
      const key = d.toISOString().slice(0, 10);
      const entry = byDay.get(key) ?? { visitors: 0, pageviews: 0 };
      sumVisitors += entry.visitors;
      sumViews += entry.pageviews;
      daily.push({
        date: `${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`,
        day: String(d.getUTCDate()),
        year: d.getUTCFullYear(),
        count: entry.visitors,
      });
    }

    const visitors =
      typeof countJson?.data?.visitors === 'number' ? countJson.data.visitors : sumVisitors;
    const allTimeVisitors =
      typeof allTimeJson?.data?.visitors === 'number'
        ? allTimeJson.data.visitors
        : Math.max(FALLBACK.allTimeVisitors, visitors);
    const views =
      typeof countJson?.data?.pageviews === 'number' ? countJson.data.pageviews : sumViews;

    const firstDay = daily[0].date;
    const lastDay = daily[daily.length - 1].date;

    return jsonResponse(
      {
        live: true,
        period: formatPeriod(startUtc, todayUtc),
        caption: formatPhtNow(now),
        footnote: `${firstDay} and ${lastDay} include partial day activity · Live via Vercel Analytics.`,
        visitors,
        allTimeVisitors,
        views,
        daily,
      },
      300
    );
  } catch {
    return jsonResponse(FALLBACK, 60);
  }
}
