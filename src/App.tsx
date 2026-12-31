import {
  ArrowDownRight,
  ArrowUpRight,
  ExternalLink,
  FileText,
  Github,
  Search,
  X,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChannelEfficiencyChart } from './components/ChannelEfficiencyChart';
import { ContactSection } from './components/ContactSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Header } from './components/Header';
import { HeroPipelineExplorer } from './components/HeroPipelineExplorer';
import { ProjectDrawer } from './components/ProjectDrawer';
import { ResumeModal } from './components/ResumeModal';
import {
  CAPABILITIES,
  HERO_STATS,
  PROFILE,
  PROJECTS,
  PUBLIC_PROFILES,
  type PortfolioProject,
  type ProjectCategory,
} from './data/portfolioData';

const CATEGORY_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'analytics', label: 'Analytics & BI' },
  { id: 'engineering', label: 'Data engineering' },
  { id: 'ml', label: 'ML & modeling' },
];

export default function App() {
  const [category, setCategory] = useState<ProjectCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);

  const flagshipNorthstar = PROJECTS[0];

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        category === 'all' || project.category.includes(category);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.repoName.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q))
      );
    });
  }, [category, searchQuery]);

  const featuredProjects = useMemo(
    () =>
      category === 'all' && !searchQuery.trim()
        ? filteredProjects.filter((p) => p.featured)
        : [],
    [category, searchQuery, filteredProjects],
  );

  const gridProjects = useMemo(
    () =>
      category === 'all' && !searchQuery.trim()
        ? filteredProjects.filter((p) => !p.featured)
        : filteredProjects,
    [category, searchQuery, filteredProjects],
  );

  return (
    <div id="top" className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Header onOpenResume={() => setResumeOpen(true)} />

      <main>
        {/* HERO SECTION — Split Screen + Full-Width Proof Strip */}
        <section className="border-b border-[#E2E8F0] bg-[#FFFFFF]">
          <div className="mx-auto max-w-[1200px] px-6 pb-14 pt-12 lg:px-8 lg:pb-16 lg:pt-16">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left Column: Typographic Anchor */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-xs font-medium text-[#1D4ED8]">
                  Data Analytics &amp; Engineering · {PROFILE.location}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.25rem,4.1vw,3.5rem)] font-semibold leading-[1.08] tracking-tight text-[#0F172A] text-balance">
                  {PROFILE.headline}
                </h1>

                <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-[#475569]">
                  {PROFILE.subheadline}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <a
                    href="#projects"
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-md bg-[#0F172A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    Explore selected work
                    <ArrowDownRight className="h-4 w-4" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-[#CBD5E1] bg-white px-5 py-2.5 text-sm font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
                  >
                    <FileText className="h-4 w-4" />
                    View CV (PDF)
                  </button>
                </div>

                {/* Quiet profile links */}
                <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E2E8F0] pt-5 text-xs text-[#475569]">
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0F172A] underline-offset-4 hover:text-[#1D4ED8] hover:underline"
                  >
                    github.com/{PROFILE.handle}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <a
                    href={PROFILE.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0F172A] underline-offset-4 hover:text-[#1D4ED8] hover:underline"
                  >
                    LinkedIn
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <span aria-hidden="true" className="text-[#CBD5E1]">
                    ·
                  </span>
                  <a
                    href={PROFILE.links.tableau}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-[#0F172A] underline-offset-4 hover:text-[#1D4ED8] hover:underline"
                  >
                    Tableau Public
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive Flagship Pipeline Explorer */}
              <div className="lg:col-span-6">
                <HeroPipelineExplorer
                  flagshipProject={flagshipNorthstar}
                  onInspectProject={setSelectedProject}
                />
              </div>
            </div>

            {/* Full-width 4-column Proof Strip below Hero Split */}
            <div className="mt-14 grid grid-cols-1 gap-8 border-t border-[#E2E8F0] pt-9 sm:grid-cols-2 lg:grid-cols-4">
              {HERO_STATS.map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-2xl font-semibold tracking-tight text-[#0F172A] tabular-nums lg:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[#334155]">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#64748B]">
                    {stat.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 01: SELECTED PROJECTS & GITHUB REPOSITORIES */}
        <section id="projects" className="py-20 lg:py-24">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 border-b border-[#E2E8F0] pb-8 lg:flex-row lg:items-end">
              <div className="max-w-xl">
                <p className="text-xs font-medium text-[#1D4ED8]">
                  01. Selected work &amp; GitHub
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0F172A] text-balance lg:text-4xl">
                  End-to-end warehouses, pipelines, and analytical case studies.
                </h2>
                <p className="mt-3 text-sm text-[#475569]">
                  Curated directly from{' '}
                  <a
                    href={PROFILE.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[#0F172A] underline decoration-[#CBD5E1] underline-offset-4 hover:text-[#1D4ED8] hover:decoration-[#1D4ED8]"
                  >
                    github.com/{PROFILE.handle}
                  </a>
                  . Select any project to inspect its architecture, metrics, and
                  schema.
                </p>
              </div>

              {/* Controls: Filter tabs + Search */}
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                <div
                  role="tablist"
                  aria-label="Filter projects by discipline"
                  className="inline-flex w-fit items-center gap-1 overflow-x-auto rounded-lg bg-[#E2E8F0]/70 p-1"
                >
                  {CATEGORY_TABS.map((tab) => {
                    const active = category === tab.id;
                    return (
                      <button
                        key={tab.id}
                        role="tab"
                        type="button"
                        aria-selected={active}
                        onClick={() => setCategory(tab.id)}
                        className={`cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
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

                <label className="relative flex items-center">
                  <span className="sr-only">Search projects</span>
                  <Search className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-[#64748B]" />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter by tool..."
                    className="h-9 w-full rounded-md border border-[#CBD5E1] bg-white pl-8 pr-8 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#1D4ED8] focus:outline-none sm:w-44 [&::-webkit-search-cancel-button]:hidden"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-2.5 cursor-pointer text-[#64748B] hover:text-[#0F172A]"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </label>
              </div>
            </div>

            {/* Featured Bento Row (visible when showing all work without search) */}
            {featuredProjects.length > 0 && (
              <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Flagship 1: Northstar Cloud (7 cols) */}
                <article
                  onClick={() => setSelectedProject(featuredProjects[0])}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedProject(featuredProjects[0]);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#94A3B8] lg:col-span-7 lg:p-8"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                      <span>{featuredProjects[0].kicker}</span>
                      <span className="font-mono tabular-nums">
                        {featuredProjects[0].updatedAt}
                      </span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                      {featuredProjects[0].title}
                    </h3>

                    <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-[#475569]">
                      {featuredProjects[0].summary}
                    </p>

                    {/* Real KPI line */}
                    <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#F1F5F9] pt-5 sm:grid-cols-4">
                      {featuredProjects[0].metrics.map((m) => (
                        <div key={m.label}>
                          <p className="font-display text-lg font-semibold text-[#0F172A] tabular-nums">
                            {m.value}
                          </p>
                          <p className="text-xs text-[#64748B]">{m.label}</p>
                        </div>
                      ))}
                    </div>

                    <ChannelEfficiencyChart />
                  </div>

                  <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 text-xs">
                    <span className="font-mono text-[#64748B]">
                      elvonking/{featuredProjects[0].repoName}
                    </span>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
                      Inspect architecture &amp; memo
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </article>

                {/* Flagship 2: Sales Data Warehouse (5 cols) */}
                {featuredProjects[1] && (
                  <article
                    onClick={() => setSelectedProject(featuredProjects[1])}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(featuredProjects[1]);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#94A3B8] lg:col-span-5 lg:p-8"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#64748B]">
                        <span>{featuredProjects[1].kicker}</span>
                        <span className="font-mono tabular-nums">
                          {featuredProjects[1].updatedAt}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                        {featuredProjects[1].title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                        {featuredProjects[1].summary}
                      </p>

                      {/* Clean 4-layer warehouse progression list */}
                      <div className="mt-6 border-t border-[#E2E8F0] pt-5">
                        <p className="text-xs font-semibold text-[#0F172A]">
                          PostgreSQL schema architecture
                        </p>
                        <ol className="mt-3 divide-y divide-[#F1F5F9]">
                          {[
                            {
                              layer: '01 · raw',
                              detail: 'customers, products, sales CSV loads',
                            },
                            {
                              layer: '02 · staging',
                              detail: 'cleaning, null handling & type rules',
                            },
                            {
                              layer: '03 · mart',
                              detail: 'dim_customer, dim_product, dim_date, fact_sales',
                            },
                            {
                              layer: '04 · analytics',
                              detail: '6 BI views feeding Streamlit dashboard',
                            },
                          ].map((row) => (
                            <li
                              key={row.layer}
                              className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3"
                            >
                              <span className="shrink-0 font-mono text-xs font-medium text-[#1D4ED8]">
                                {row.layer}
                              </span>
                              <span className="text-xs text-[#475569] sm:text-right">
                                {row.detail}
                              </span>
                            </li>
                          ))}
                        </ol>
                      </div>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4 text-xs">
                      <span className="font-mono text-[#64748B]">
                        elvonking/{featuredProjects[1].repoName}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
                        View schema details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </article>
                )}
              </div>
            )}

            {/* 3-Column Secondary / Filtered Project Grid */}
            {gridProjects.length > 0 ? (
              <div
                className={`${
                  featuredProjects.length > 0 ? 'mt-6' : 'mt-10'
                } grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3`}
              >
                {gridProjects.map((project) => (
                  <article
                    key={project.id}
                    onClick={() => setSelectedProject(project)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="group flex cursor-pointer flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 transition-colors hover:border-[#94A3B8]"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#64748B]">
                        <span className="truncate">
                          {project.primaryLanguage}
                        </span>
                        <span className="shrink-0 font-mono tabular-nums">
                          {project.updatedAt}
                        </span>
                      </div>

                      <h3 className="mt-3 font-display text-lg font-semibold leading-snug tracking-tight text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                        {project.title}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {project.summary}
                      </p>

                      {/* Quiet stack metadata line (zero pills) */}
                      <p className="mt-4 text-xs text-[#64748B]">
                        {project.stack.slice(0, 4).join(' · ')}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#F1F5F9] pt-4 text-xs">
                      <span className="truncate font-mono text-[#64748B]">
                        {project.repoName}
                      </span>
                      <div className="flex shrink-0 items-center gap-3">
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center gap-1 font-medium text-[#475569] hover:text-[#1D4ED8]"
                          >
                            Demo
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                        <span className="inline-flex items-center gap-0.5 font-semibold text-[#1D4ED8]">
                          Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="mt-10 rounded-xl border border-[#E2E8F0] bg-white px-6 py-12 text-center">
                <p className="text-sm font-medium text-[#0F172A]">
                  No repositories matched &ldquo;{searchQuery}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCategory('all');
                  }}
                  className="mt-3 cursor-pointer text-xs font-semibold text-[#1D4ED8] hover:underline"
                >
                  Reset filters
                </button>
              </div>
            )}

            {/* Direct link to full GitHub profile */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-6 text-sm">
              <p className="text-[#475569]">
                Showing 8 featured data &amp; engineering repositories out of 13
                public repos on GitHub.
              </p>
              <a
                href={`${PROFILE.links.github}?tab=repositories`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 whitespace-nowrap font-medium text-[#0F172A] transition-colors hover:text-[#1D4ED8]"
              >
                <Github className="h-4 w-4" />
                Browse all repositories
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 02: EXPERIENCE & CAREER TIMELINE */}
        <ExperienceSection />

        {/* SECTION 03: TECHNICAL STACK & CAPABILITIES */}
        <section
          id="capabilities"
          className="border-t border-[#E2E8F0] bg-[#F8FAFC] py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#1D4ED8]">
                03. Capabilities &amp; stack
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0F172A] text-balance lg:text-4xl">
                Built for both pipeline reliability and boardroom clarity.
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
              {CAPABILITIES.map((group) => (
                <div
                  key={group.id}
                  className="border-t border-[#0F172A]/20 pt-5"
                >
                  <p className="font-mono text-xs text-[#1D4ED8] tabular-nums">
                    {group.index}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-semibold tracking-tight text-[#0F172A]">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#64748B]">
                    {group.description}
                  </p>
                  <ul className="mt-5 space-y-2 border-t border-[#E2E8F0] pt-4 text-sm text-[#334155]">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 04: PUBLIC PROFILES & WRITING */}
        <section
          id="profiles"
          className="border-t border-[#E2E8F0] bg-white py-20 lg:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#1D4ED8]">
                04. Public work &amp; writing
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#0F172A] text-balance lg:text-4xl">
                Dashboards, repositories, and notes across the web.
              </h2>
            </div>

            <div className="mt-10 divide-y divide-[#E2E8F0] border-t border-b border-[#E2E8F0]">
              {PUBLIC_PROFILES.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-1 items-center gap-4 py-6 transition-colors hover:bg-[#F8FAFC] md:grid-cols-12 md:px-3"
                >
                  <div className="md:col-span-4">
                    <h3 className="font-display text-lg font-semibold text-[#0F172A] transition-colors group-hover:text-[#1D4ED8]">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#64748B]">
                      {item.platform}
                    </p>
                  </div>
                  <p className="text-sm leading-relaxed text-[#475569] md:col-span-7">
                    {item.description}
                  </p>
                  <div className="flex md:col-span-1 md:justify-end">
                    <ArrowUpRight className="h-4 w-4 text-[#64748B] transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#1D4ED8]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 05: CONTACT */}
        <ContactSection onOpenResume={() => setResumeOpen(true)} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-white/10 bg-[#0F172A] py-8 text-xs text-[#94A3B8]">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-4 px-6 sm:flex-row sm:items-center lg:px-8">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.location}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href="#projects"
              className="transition-colors hover:text-white"
            >
              Projects
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-white"
            >
              Experience
            </a>
            <a
              href="#capabilities"
              className="transition-colors hover:text-white"
            >
              Capabilities
            </a>
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Resume
            </button>
          </div>
        </div>
      </footer>

      {/* Case Study Slide-Over Drawer */}
      <ProjectDrawer
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Embedded Resume PDF Modal */}
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
