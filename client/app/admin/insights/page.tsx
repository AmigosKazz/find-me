"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import dynamic from "next/dynamic";
import {
  api,
  type GlobalInsights,
  type Granularity,
  type LinkInsights,
  type LinkItem,
} from "@/lib/api";
import Heatmap from "@/components/admin/insights/Heatmap";

const TrendChart = dynamic(
  () => import("@/components/admin/insights/InsightsCharts").then((m) => m.TrendChart),
  { ssr: false, loading: () => <ChartSkeleton /> },
);
const VisitorSplitChart = dynamic(
  () => import("@/components/admin/insights/InsightsCharts").then((m) => m.VisitorSplitChart),
  { ssr: false, loading: () => <ChartSkeleton /> },
);
const CategoryDonut = dynamic(
  () => import("@/components/admin/insights/InsightsCharts").then((m) => m.CategoryDonut),
  { ssr: false, loading: () => <ChartSkeleton /> },
);
const CategoryBar = dynamic(
  () => import("@/components/admin/insights/InsightsCharts").then((m) => m.CategoryBar),
  { ssr: false, loading: () => <ChartSkeleton /> },
);

const RANGES = [
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
];
const GRANULARITIES: Granularity[] = ["daily", "weekly", "monthly"];

function isoDate(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function isGlobal(d: GlobalInsights | LinkInsights): d is GlobalInsights {
  return "topLinks" in d;
}

export default function InsightsPage() {
  const [links, setLinks] = useState<LinkItem[]>([]);
  const [scope, setScope] = useState<string>("all"); // "all" or a link id
  const [rangeDays, setRangeDays] = useState(30);
  const [granularity, setGranularity] = useState<Granularity>("daily");
  const [data, setData] = useState<GlobalInsights | LinkInsights | null>(null);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  const range = useMemo(() => {
    const to = new Date();
    const from = new Date();
    from.setDate(from.getDate() - (rangeDays - 1));
    return { from: isoDate(from), to: isoDate(to) };
  }, [rangeDays]);

  useEffect(() => {
    api.links.list().then(setLinks).catch(() => setLinks([]));
  }, []);

  useEffect(() => {
    let alive = true;
    const query = { from: range.from, to: range.to, granularity };
    const req =
      scope === "all"
        ? api.insights.global(query)
        : api.insights.forLink(scope, query);
    req
      .then((d) => {
        if (!alive) return;
        setData(d);
        setLoading(false);
        setFailed(false);
      })
      .catch(() => {
        if (!alive) return;
        setFailed(true);
        setLoading(false);
      });
    return () => {
      alive = false;
    };
  }, [scope, range.from, range.to, granularity]);

  function refetch(apply: () => void) {
    setLoading(true);
    apply();
  }

  const summary = data?.summary;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-8 sm:px-8">
      {/* controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <label htmlFor="scope" className="text-xs font-semibold text-ink-soft">
            Showing
          </label>
          <select
            id="scope"
            value={scope}
            onChange={(e) => refetch(() => setScope(e.target.value))}
            className="max-w-[220px] truncate rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-semibold text-ink shadow-card outline-none transition-colors hover:border-ink/25 focus:border-primary"
          >
            <option value="all">All links</option>
            {links.map((l) => (
              <option key={l.id} value={l.id}>
                {l.title}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            options={RANGES.map((r) => ({ value: String(r.days), label: r.label }))}
            value={String(rangeDays)}
            onChange={(v) => refetch(() => setRangeDays(Number(v)))}
          />
          <Segmented
            options={GRANULARITIES.map((g) => ({ value: g, label: g[0].toUpperCase() + g.slice(1) }))}
            value={granularity}
            onChange={(v) => refetch(() => setGranularity(v as Granularity))}
          />
        </div>
      </div>

      {failed ? (
        <Card>
          <div className="grid h-40 place-items-center text-sm text-ink-soft">
            Couldn&apos;t load insights. Please try again.
          </div>
        </Card>
      ) : (
        <>
          {/* KPI cards */}
          <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">
            <Stat label="Views" value={summary?.views} loading={loading} tone="sky" />
            <Stat label="Clicks" value={summary?.clicks} loading={loading} tone="primary" />
            <Stat label="Click-through rate" value={summary?.ctr} suffix="%" loading={loading} tone="coral" />
            <Stat label="Unique visitors" value={summary?.uniqueVisitors} loading={loading} tone="mint" />
            <Stat label="Returning" value={summary?.returningVisitors} loading={loading} tone="lilac" />
          </div>

          {/* trend */}
          <Card title="Traffic over time" subtitle="Views and clicks">
            <div className="h-72">
              {data ? <TrendChart points={data.trend} /> : <ChartSkeleton />}
            </div>
          </Card>

          {data && isGlobal(data) && (
            <div className="grid gap-6 lg:grid-cols-2">
              <Card title="New vs returning visitors" subtitle="Visitor mix over time">
                <div className="h-64">
                  <VisitorSplitChart points={data.visitorTrend} />
                </div>
              </Card>
              <Card title="Top performing links" subtitle="By clicks">
                <TopLinks items={data.topLinks} />
              </Card>
            </div>
          )}

          {/* distributions */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card title="Devices" subtitle="Unique visitors by device">
              <div className="h-64">
                {data ? <CategoryDonut items={data.devices} /> : <ChartSkeleton />}
              </div>
            </Card>
            <Card title="Browsers" subtitle="Unique visitors by browser">
              <div className="h-64">
                {data ? <CategoryBar items={data.browsers} color="#5aa7ff" /> : <ChartSkeleton />}
              </div>
            </Card>
            <Card title="Top locations" subtitle="Unique visitors by country">
              <div className="h-64">
                {data ? <CategoryBar items={data.countries} color="#2fd18c" /> : <ChartSkeleton />}
              </div>
            </Card>
            <Card title="Referral sources" subtitle="Where clicks come from">
              <div className="h-64">
                {data ? <CategoryBar items={data.referrers} color="#a78bfa" /> : <ChartSkeleton />}
              </div>
            </Card>
          </div>

          {/* heatmap */}
          <Card title="Peak activity" subtitle="Events by day and hour">
            {data ? <Heatmap points={data.heatmap} /> : <ChartSkeleton />}
          </Card>
        </>
      )}
    </div>
  );
}

// ---- presentational pieces ------------------------------------------------

const TONES: Record<string, string> = {
  sky: "text-sky",
  primary: "text-primary",
  coral: "text-coral",
  mint: "text-mint",
  lilac: "text-lilac",
};

function Stat({
  label,
  value,
  suffix,
  loading,
  tone,
}: {
  label: string;
  value: number | undefined;
  suffix?: string;
  loading: boolean;
  tone: string;
}) {
  return (
    <div className="rounded-2xl border border-ink/8 bg-white p-4 shadow-card">
      <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-soft">{label}</p>
      {loading || value === undefined ? (
        <div className="mt-2 h-7 w-16 animate-pulse rounded-md bg-ink/5" />
      ) : (
        <p className={`mt-1 font-display text-2xl font-bold ${TONES[tone] ?? "text-ink"}`}>
          {value.toLocaleString()}
          {suffix}
        </p>
      )}
    </div>
  );
}

function Card({
  title,
  subtitle,
  children,
}: {
  title?: string;
  subtitle?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-ink/8 bg-white p-5 shadow-card">
      {title && (
        <div className="mb-4">
          <h2 className="font-display text-base font-bold text-ink">{title}</h2>
          {subtitle && <p className="text-xs text-ink-soft">{subtitle}</p>}
        </div>
      )}
      {children}
    </section>
  );
}

function TopLinks({ items }: { items: GlobalInsights["topLinks"] }) {
  if (items.length === 0) {
    return <div className="grid h-56 place-items-center text-sm text-ink-soft">No clicks yet.</div>;
  }
  const max = Math.max(...items.map((i) => i.clicks), 1);
  return (
    <ol className="flex flex-col gap-3">
      {items.map((l, i) => (
        <li key={l.id} className="flex items-center gap-3">
          <span className="grid size-6 shrink-0 place-items-center rounded-full bg-ink/[0.06] text-[11px] font-bold text-ink-soft">
            {i + 1}
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex items-baseline justify-between gap-3">
              <p className="truncate text-sm font-semibold text-ink">{l.title}</p>
              <p className="shrink-0 text-xs font-semibold text-ink-soft">
                {l.clicks.toLocaleString()} clicks · {l.ctr}%
              </p>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-ink/5">
              <div
                className="h-full rounded-full bg-primary"
                style={{ width: `${(l.clicks / max) * 100}%` }}
              />
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Segmented({
  options,
  value,
  onChange,
}: {
  options: { value: string; label: string }[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="inline-flex rounded-full border border-ink/10 bg-white p-1 shadow-card">
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          onClick={() => onChange(o.value)}
          className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            value === o.value ? "bg-ink text-cream" : "text-ink-soft hover:text-ink"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}

function ChartSkeleton() {
  return <div className="h-full min-h-40 w-full animate-pulse rounded-xl bg-ink/5" />;
}
