import { useState } from 'react';
import { NORTHSTAR_CHANNEL_METRICS } from '../data/portfolioData';

export function ChannelEfficiencyChart() {
  const [hoveredChannel, setHoveredChannel] = useState<string | null>(null);
  const maxVal = 16;

  return (
    <div className="mt-6 border-t border-[#E2E8F0] pt-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <p className="text-xs font-semibold text-[#0F172A]">
          Channel unit economics — LTV:CAC ratio (36-month cohort)
        </p>
        <span className="font-mono text-xs text-[#64748B] tabular-nums">
          80% gross margin · 60-mo cap
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {NORTHSTAR_CHANNEL_METRICS.map((row) => {
          const widthPct = Math.max((row.ltvCac / maxVal) * 100, 3);
          const isBlended = row.channel === 'Blended Average';
          const isLeak = row.channel === 'Paid Social';
          const isActive = hoveredChannel === row.channel;

          return (
            <div
              key={row.channel}
              onMouseEnter={() => setHoveredChannel(row.channel)}
              onMouseLeave={() => setHoveredChannel(null)}
              className="group cursor-default"
            >
              <div className="flex items-baseline justify-between gap-4 text-xs">
                <div className="flex flex-wrap items-baseline gap-x-2">
                  <span className="font-medium text-[#0F172A]">
                    {row.channel}
                  </span>
                  <span className="text-[#64748B]">· {row.spendShare}</span>
                </div>
                <span
                  className={`shrink-0 font-mono font-medium tabular-nums ${
                    isLeak
                      ? 'text-[#B45309]'
                      : isBlended
                        ? 'text-[#475569]'
                        : 'text-[#1D4ED8]'
                  }`}
                >
                  {row.ltvCac.toFixed(2)}×
                </span>
              </div>

              <div className="mt-1.5 h-2 w-full overflow-hidden rounded-sm bg-[#F1F5F9]">
                <div
                  style={{ width: `${widthPct}%` }}
                  className={`h-full rounded-sm transition-opacity duration-150 ${
                    isLeak
                      ? 'bg-[#D97706]'
                      : isBlended
                        ? 'bg-[#64748B]'
                        : 'bg-[#1D4ED8]'
                  } ${
                    hoveredChannel && !isActive ? 'opacity-45' : 'opacity-100'
                  }`}
                />
              </div>

              {isActive && (
                <p className="mt-1 text-xs text-[#475569]">
                  {row.note}
                  {row.nrr !== null && ` · ${row.nrr}% 12M NRR`}
                  {row.paybackMonths !== null &&
                    ` · ${row.paybackMonths} mo payback`}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
