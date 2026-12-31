import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  FLAGSHIP_PIPELINE_STAGES,
  type PortfolioProject,
} from '../data/portfolioData';

interface HeroPipelineExplorerProps {
  flagshipProject: PortfolioProject;
  onInspectProject: (project: PortfolioProject) => void;
}

export function HeroPipelineExplorer({
  flagshipProject,
  onInspectProject,
}: HeroPipelineExplorerProps) {
  const [activeId, setActiveId] = useState<string>(FLAGSHIP_PIPELINE_STAGES[2].id);

  const activeStage =
    FLAGSHIP_PIPELINE_STAGES.find((stage) => stage.id === activeId) ??
    FLAGSHIP_PIPELINE_STAGES[0];

  return (
    <div className="flex h-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 lg:p-7">
      {/* Header row */}
      <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <p className="text-xs font-medium text-[#64748B]">
            Featured architecture · DuckDB &amp; dbt
          </p>
          <h2 className="mt-1 font-display text-lg font-semibold tracking-tight text-[#0F172A]">
            Northstar Cloud Revenue Warehouse
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onInspectProject(flagshipProject)}
          className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap text-xs font-medium text-[#1D4ED8] transition-colors hover:text-[#1E40AF]"
        >
          Case study
          <ArrowUpRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Interactive 4-stage pipeline selector */}
      <div className="mt-5">
        <div
          role="tablist"
          aria-label="Warehouse pipeline layers"
          className="grid grid-cols-2 gap-2 sm:grid-cols-4"
        >
          {FLAGSHIP_PIPELINE_STAGES.map((stage, idx) => {
            const isActive = stage.id === activeStage.id;
            return (
              <button
                key={stage.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(stage.id)}
                className={`group flex cursor-pointer flex-col items-start rounded-lg border p-3 text-left transition-colors ${
                  isActive
                    ? 'border-[#1D4ED8] bg-[#EFF6FF]/70 text-[#0F172A]'
                    : 'border-[#E2E8F0] bg-[#F8FAFC] text-[#475569] hover:border-[#CBD5E1] hover:bg-white'
                }`}
              >
                <div className="flex w-full items-center justify-between gap-1">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isActive ? 'font-medium text-[#1D4ED8]' : 'text-[#64748B]'
                    }`}
                  >
                    {stage.step}
                  </span>
                  {idx < FLAGSHIP_PIPELINE_STAGES.length - 1 && (
                    <ArrowRight
                      className={`hidden h-3 w-3 sm:block ${
                        isActive ? 'text-[#1D4ED8]' : 'text-[#94A3B8]'
                      }`}
                    />
                  )}
                </div>
                <span className="mt-2 whitespace-nowrap text-xs font-semibold leading-snug text-[#0F172A]">
                  {stage.id === 'raw'
                    ? 'Raw'
                    : stage.id === 'staging'
                      ? 'Staging'
                      : stage.id === 'mart'
                        ? 'Star Schema'
                        : 'BI & Memo'}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active SVG lineage connector bar */}
        <div className="mt-4 overflow-hidden">
          <svg
            viewBox="0 0 400 24"
            className="h-6 w-full"
            aria-hidden="true"
            preserveAspectRatio="none"
          >
            <line
              x1="12"
              y1="12"
              x2="388"
              y2="12"
              stroke="#E2E8F0"
              strokeWidth="1.5"
            />
            {FLAGSHIP_PIPELINE_STAGES.map((stage, i) => {
              const cx = 50 + i * 100;
              const active = stage.id === activeStage.id;
              return (
                <g key={stage.id}>
                  <circle
                    cx={cx}
                    cy={12}
                    r={active ? 5 : 3.5}
                    fill={active ? '#1D4ED8' : '#FFFFFF'}
                    stroke={active ? '#1D4ED8' : '#94A3B8'}
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Selected layer detail (no nested card border clutter, just clean surface & hairlines) */}
        <div className="mt-2 border-t border-[#E2E8F0] pt-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-display text-base font-semibold text-[#0F172A]">
              {activeStage.step}. {activeStage.title}
            </h3>
            <span className="font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
              {activeStage.highlight}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-[#475569]">
            {activeStage.detail}
          </p>

          {/* Table / artifact listing as clean monospace grid */}
          <ul className="mt-4 grid grid-cols-1 gap-x-4 gap-y-1.5 border-t border-[#F1F5F9] pt-3 sm:grid-cols-2">
            {activeStage.tables.map((table) => (
              <li
                key={table}
                className="truncate font-mono text-xs text-[#334155] tabular-nums"
              >
                {table}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer note */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B]">
        <span>Select a layer above to inspect lineage</span>
        <span className="font-mono tabular-nums">github.com/elvonking</span>
      </div>
    </div>
  );
}
