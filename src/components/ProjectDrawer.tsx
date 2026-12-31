import { ExternalLink, Github, X } from 'lucide-react';
import { useEffect } from 'react';
import type { PortfolioProject } from '../data/portfolioData';

interface ProjectDrawerProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-project-title"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close case study drawer"
        onClick={onClose}
        className="animate-fade-in absolute inset-0 cursor-pointer bg-[#0F172A]/40 backdrop-blur-[2px]"
      />

      {/* Slide-over panel */}
      <div className="animate-slide-in-right relative z-10 flex h-full w-full max-w-2xl flex-col bg-white shadow-2xl">
        {/* Sticky top header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] px-6 py-5 lg:px-8">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#64748B]">
              {project.kicker} · Updated {project.updatedAt}
            </p>
            <h2
              id="drawer-project-title"
              className="mt-1 font-display text-xl font-semibold tracking-tight text-[#0F172A] lg:text-2xl"
            >
              {project.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-[#E2E8F0] text-[#475569] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 lg:px-8">
          {/* Metrics row */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-4 border-b border-[#E2E8F0] pb-6 sm:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-display text-lg font-semibold text-[#0F172A] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-0.5 text-xs font-medium text-[#475569]">
                  {metric.label}
                </p>
                {metric.context && (
                  <p className="mt-0.5 text-xs text-[#64748B]">
                    {metric.context}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Overview */}
          <div className="mt-6 space-y-5">
            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
                Context &amp; business problem
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {project.problem}
              </p>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
                Architecture &amp; approach
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Pipeline flow if present */}
          {project.architecture && project.architecture.length > 0 && (
            <div className="mt-7 border-t border-[#E2E8F0] pt-6">
              <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
                End-to-end flow
              </h3>
              <ol className="mt-3 divide-y divide-[#F1F5F9]">
                {project.architecture.map((step, i) => (
                  <li
                    key={step}
                    className="flex items-baseline gap-3 py-2 text-sm text-[#334155]"
                  >
                    <span className="shrink-0 font-mono text-xs font-medium text-[#1D4ED8] tabular-nums">
                      0{i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Verified findings / impact */}
          <div className="mt-7 border-t border-[#E2E8F0] pt-6">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
              Key findings &amp; outcomes
            </h3>
            <ul className="mt-3 space-y-2.5">
              {project.impact.map((item) => (
                <li
                  key={item}
                  className="text-sm leading-relaxed text-[#475569]"
                >
                  <span className="mr-2 font-mono text-xs text-[#1D4ED8]">
                    —
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Schema / Code snippet */}
          {project.codeSnippet && (
            <div className="mt-7 border-t border-[#E2E8F0] pt-6">
              <p className="text-xs font-semibold tracking-wide text-[#0F172A]">
                {project.codeSnippet.label}
              </p>
              <pre className="mt-3 overflow-x-auto rounded-lg border border-[#E2E8F0] bg-[#0F172A] p-4 font-mono text-xs leading-relaxed text-[#E2E8F0]">
                <code>{project.codeSnippet.code}</code>
              </pre>
            </div>
          )}

          {/* Stack summary as clean unboxed typographic line */}
          <div className="mt-7 border-t border-[#E2E8F0] pt-5">
            <p className="text-xs font-semibold text-[#0F172A]">
              Tools &amp; technologies
            </p>
            <p className="mt-2 text-sm text-[#475569]">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        {/* Sticky footer actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-4 lg:px-8">
          <p className="font-mono text-xs text-[#64748B]">
            elvonking/{project.repoName}
          </p>
          <div className="flex items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#CBD5E1] bg-white px-4 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
              >
                Live demo
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F172A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Github className="h-3.5 w-3.5" />
              View on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
