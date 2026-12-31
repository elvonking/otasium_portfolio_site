import { useMemo, useState } from 'react';
import {
  EXPERIENCE,
  PROFILE,
  type RoleFocus,
} from '../data/portfolioData';

const FOCUS_TABS: { id: RoleFocus; label: string }[] = [
  { id: 'all', label: 'All roles' },
  { id: 'analytics', label: 'Analytics & BI' },
  { id: 'engineering', label: 'Data engineering' },
];

export function ExperienceSection() {
  const [focus, setFocus] = useState<RoleFocus>('all');

  const items = useMemo(() => {
    if (focus === 'all') return EXPERIENCE;
    return EXPERIENCE.filter((role) => role.focus.includes(focus));
  }, [focus]);

  return (
    <section
      id="experience"
      className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#1D4ED8]">
              02. Career history
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0F172A] text-balance lg:text-4xl">
              Experience across SaaS, fintech, policy, and advisory.
            </h2>
          </div>

          {/* Interactive role-focus segmented control */}
          <div
            role="tablist"
            aria-label="Filter experience by focus"
            className="inline-flex w-fit items-center gap-1 rounded-lg bg-[#F1F5F9] p-1"
          >
            {FOCUS_TABS.map((tab) => {
              const active = focus === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setFocus(tab.id)}
                  className={`cursor-pointer whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#0F172A] shadow-xs'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Clean editorial ledger rows separated by hairline borders */}
        <div className="divide-y divide-[#E2E8F0]">
          {items.map((item) => {
            const visibleBullets =
              focus === 'all'
                ? item.bullets
                : item.bullets.filter(
                    (b) => b.tag === focus || b.tag === 'both',
                  );

            return (
              <article
                key={item.id}
                className="grid grid-cols-1 gap-6 py-9 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left column: Role meta */}
                <div className="lg:col-span-4">
                  <p className="font-mono text-xs text-[#64748B] tabular-nums">
                    {item.period}
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-[#0F172A]">
                    {item.role}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#334155]">
                    {item.company}
                  </p>
                  <p className="mt-1 text-xs text-[#64748B]">{item.domain}</p>
                </div>

                {/* Right column: Impact bullets + tools */}
                <div className="lg:col-span-8">
                  <ul className="space-y-2.5">
                    {visibleBullets.map((bullet) => (
                      <li
                        key={bullet.text}
                        className="max-w-[68ch] text-[15px] leading-relaxed text-[#334155]"
                      >
                        <span className="mr-2.5 font-mono text-xs text-[#1D4ED8]">
                          —
                        </span>
                        {bullet.text}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 text-xs text-[#64748B]">
                    {item.tools.join(' · ')}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Education row */}
        <div className="mt-4 grid grid-cols-1 gap-4 border-t border-[#0F172A]/15 pt-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium text-[#64748B]">Education</p>
            <h3 className="mt-1 font-display text-lg font-semibold text-[#0F172A]">
              {PROFILE.education.school}
            </h3>
          </div>
          <div className="flex items-center lg:col-span-8">
            <p className="text-[15px] text-[#334155]">
              {PROFILE.education.degree}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
