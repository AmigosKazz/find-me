"use client";

import { useMemo } from "react";
import type { HeatPoint } from "@/lib/api";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const HOUR_LABELS = [0, 6, 12, 18, 23];

/** Day-of-week × hour-of-day activity grid. Postgres DOW: 0 = Sunday. */
export default function Heatmap({ points }: { points: HeatPoint[] }) {
  const { grid, max } = useMemo(() => {
    const g = Array.from({ length: 7 }, () => new Array<number>(24).fill(0));
    let m = 0;
    for (const p of points) {
      if (p.day >= 0 && p.day < 7 && p.hour >= 0 && p.hour < 24) {
        g[p.day][p.hour] = p.count;
        if (p.count > m) m = p.count;
      }
    }
    return { grid: g, max: m };
  }, [points]);

  if (max === 0) {
    return (
      <div className="grid h-40 place-items-center text-sm text-ink-soft">
        No activity in this range yet.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <div className="min-w-[560px]">
        <div className="flex flex-col gap-1">
          {grid.map((row, day) => (
            <div key={day} className="flex items-center gap-1">
              <span className="w-9 shrink-0 text-right text-[11px] font-semibold text-ink-soft">
                {DAYS[day]}
              </span>
              <div className="flex flex-1 gap-1">
                {row.map((count, hour) => {
                  const intensity = count === 0 ? 0 : 0.15 + 0.85 * (count / max);
                  return (
                    <div
                      key={hour}
                      title={`${DAYS[day]} ${String(hour).padStart(2, "0")}:00 — ${count} event${count === 1 ? "" : "s"}`}
                      className="h-6 flex-1 rounded-[4px] transition-colors"
                      style={{
                        backgroundColor:
                          count === 0 ? "rgba(35,32,58,0.05)" : `rgba(47,209,140,${intensity})`,
                      }}
                    />
                  );
                })}
              </div>
            </div>
          ))}
          <div className="flex items-center gap-1 pl-10">
            <div className="relative flex-1">
              {HOUR_LABELS.map((h) => (
                <span
                  key={h}
                  className="absolute text-[10px] text-ink-soft"
                  style={{ left: `${(h / 23) * 100}%`, transform: "translateX(-50%)" }}
                >
                  {String(h).padStart(2, "0")}h
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
