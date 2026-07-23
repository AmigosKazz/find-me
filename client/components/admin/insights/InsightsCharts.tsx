"use client";

import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  Legend,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Bar, Doughnut, Line } from "react-chartjs-2";
import type { CategoryCount, TrendPoint, VisitorTrendPoint } from "@/lib/api";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Filler,
  Tooltip,
  Legend,
);

const INK = "#23203a";
const INK_SOFT = "#5f5b78";
const GRID = "rgba(35,32,58,0.06)";

// Brand palette for categorical slices.
export const PALETTE = [
  "#6d5df6",
  "#ff6957",
  "#2fd18c",
  "#5aa7ff",
  "#ffc53d",
  "#a78bfa",
  "#ff8ed2",
  "#0e7a4f",
  "#7a2540",
  "#2665d6",
  "#f59e0b",
  "#14b8a6",
];

ChartJS.defaults.font.family =
  "var(--font-dm), ui-sans-serif, system-ui, sans-serif";
ChartJS.defaults.color = INK_SOFT;

function shortDate(iso: string): string {
  const d = new Date(iso + "T00:00:00");
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

const baseTooltip = {
  backgroundColor: INK,
  padding: 10,
  cornerRadius: 10,
  titleFont: { weight: "bold" as const },
  displayColors: true,
  boxPadding: 4,
};

export function TrendChart({ points }: { points: TrendPoint[] }) {
  const labels = points.map((p) => shortDate(p.date));
  const options: ChartOptions<"line"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { position: "top", labels: { usePointStyle: true, boxWidth: 8, padding: 16 } },
      tooltip: baseTooltip,
    },
    scales: {
      x: { grid: { display: false }, ticks: { maxRotation: 0, autoSkipPadding: 24 } },
      y: { beginAtZero: true, grid: { color: GRID }, border: { display: false }, ticks: { precision: 0 } },
    },
  };
  const data = {
    labels,
    datasets: [
      {
        label: "Views",
        data: points.map((p) => p.views),
        borderColor: PALETTE[3],
        backgroundColor: "rgba(90,167,255,0.12)",
        fill: true,
        tension: 0.35,
        pointRadius: 0,
        pointHoverRadius: 4,
        borderWidth: 2.5,
      },
      {
        label: "Clicks",
        data: points.map((p) => p.clicks),
        borderColor: PALETTE[0],
        backgroundColor: "rgba(109,93,246,0.12)",
        fill: true,
        tension: 0.35,
        pointRadius: 0,
        pointHoverRadius: 4,
        borderWidth: 2.5,
      },
    ],
  };
  return <Line options={options} data={data} />;
}

export function VisitorSplitChart({ points }: { points: VisitorTrendPoint[] }) {
  const labels = points.map((p) => shortDate(p.date));
  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { position: "top", labels: { usePointStyle: true, boxWidth: 8, padding: 16 } },
      tooltip: baseTooltip,
    },
    scales: {
      x: { stacked: true, grid: { display: false }, ticks: { maxRotation: 0, autoSkipPadding: 24 } },
      y: { stacked: true, beginAtZero: true, grid: { color: GRID }, border: { display: false }, ticks: { precision: 0 } },
    },
  };
  const data = {
    labels,
    datasets: [
      {
        label: "New",
        data: points.map((p) => p.newVisitors),
        backgroundColor: PALETTE[2],
        borderRadius: 4,
        maxBarThickness: 22,
      },
      {
        label: "Returning",
        data: points.map((p) => p.returningVisitors),
        backgroundColor: PALETTE[0],
        borderRadius: 4,
        maxBarThickness: 22,
      },
    ],
  };
  return <Bar options={options} data={data} />;
}

export function CategoryDonut({ items }: { items: CategoryCount[] }) {
  const options: ChartOptions<"doughnut"> = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: "62%",
    plugins: {
      legend: { position: "right", labels: { usePointStyle: true, boxWidth: 8, padding: 12 } },
      tooltip: baseTooltip,
    },
  };
  const data = {
    labels: items.map((i) => i.label),
    datasets: [
      {
        data: items.map((i) => i.count),
        backgroundColor: items.map((_, i) => PALETTE[i % PALETTE.length]),
        borderColor: "#fff",
        borderWidth: 2,
      },
    ],
  };
  return <Doughnut options={options} data={data} />;
}

export function CategoryBar({ items, color = PALETTE[0] }: { items: CategoryCount[]; color?: string }) {
  const options: ChartOptions<"bar"> = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y",
    plugins: { legend: { display: false }, tooltip: baseTooltip },
    scales: {
      x: { beginAtZero: true, grid: { color: GRID }, border: { display: false }, ticks: { precision: 0 } },
      y: { grid: { display: false }, border: { display: false } },
    },
  };
  const data = {
    labels: items.map((i) => i.label),
    datasets: [
      {
        data: items.map((i) => i.count),
        backgroundColor: color,
        borderRadius: 6,
        maxBarThickness: 20,
      },
    ],
  };
  return <Bar options={options} data={data} />;
}
