import { ArrowUpRight, Check, Copy, FileText, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  onOpenResume: () => void;
}

const ROLE_INQUIRY_TEMPLATES = [
  {
    id: 'analytics-eng',
    label: 'Analytics Engineer',
    subject: 'Analytics Engineer opportunity',
    body: `Hi Elvis,\n\nI reviewed your portfolio and GitHub warehouse projects (especially Northstar Cloud and your SQL/dbt work) and would love to discuss an Analytics Engineer role with our team.\n\nBest,`,
  },
  {
    id: 'data-eng',
    label: 'Data Engineer',
    subject: 'Data Engineer opportunity',
    body: `Hi Elvis,\n\nI came across your data engineering experience with Snowflake, dbt, Fivetran, PySpark, and Kafka and wanted to connect about a Data Engineer opening.\n\nBest,`,
  },
  {
    id: 'senior-analyst',
    label: 'Senior Data Analyst',
    subject: 'Senior Data Analyst / BI Lead opportunity',
    body: `Hi Elvis,\n\nYour experience building executive BI environments, KPI governance, and experimentation pipelines stood out to us. Would you be open to a quick conversation?\n\nBest,`,
  },
];

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [selectedRole, setSelectedRole] = useState(ROLE_INQUIRY_TEMPLATES[0].id);

  const template =
    ROLE_INQUIRY_TEMPLATES.find((t) => t.id === selectedRole) ??
    ROLE_INQUIRY_TEMPLATES[0];

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    template.subject,
  )}&body=${encodeURIComponent(template.body)}`;

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API fallback omitted for unsupported sandboxes
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-[#E2E8F0] bg-[#0F172A] py-20 text-white lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[#93C5FD]">
              05. Get in touch
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white text-balance lg:text-4xl">
              Open to Analytics Engineering, Data Engineering, and Senior BI roles.
            </h2>
            <p className="mt-4 max-w-[54ch] text-[15px] leading-relaxed text-[#CBD5E1]">
              Based in {PROFILE.location} and experienced partnering with
              distributed product, finance, and leadership teams. Reach out
              directly by email or review my attached CV.
            </p>

            {/* Direct contact actions */}
            <div className="mt-8 space-y-3 border-t border-white/15 pt-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="font-mono text-sm text-white transition-colors hover:text-[#93C5FD]"
                >
                  {PROFILE.email}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.email, 'email')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-white"
                >
                  {copiedField === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#93C5FD]" />
                      Copied email
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-sm text-white tabular-nums transition-colors hover:text-[#93C5FD]"
                >
                  {PROFILE.phone}
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.phone, 'phone')}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:text-white"
                >
                  {copiedField === 'phone' ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#93C5FD]" />
                      Copied phone
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex cursor-pointer items-center gap-2 whitespace-nowrap rounded-md border border-white/25 px-4 py-2.5 text-sm font-medium text-white transition-colors hover:border-white hover:bg-white/10"
              >
                <FileText className="h-4 w-4" />
                View Resume (PDF)
              </button>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#CBD5E1] transition-colors hover:text-white"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-sm font-medium text-[#CBD5E1] transition-colors hover:text-white"
              >
                GitHub
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Right column: Role-tailored email launcher */}
          <div className="lg:col-span-6">
            <div className="rounded-xl border border-white/15 bg-white/[0.04] p-6 lg:p-7">
              <p className="text-xs font-medium text-[#93C5FD]">
                Quick intro draft
              </p>
              <p className="mt-1 text-sm text-[#CBD5E1]">
                Choose a role track to open a pre-addressed email draft in your
                mail client.
              </p>

              <div
                role="tablist"
                aria-label="Choose inquiry role track"
                className="mt-5 flex flex-wrap gap-2"
              >
                {ROLE_INQUIRY_TEMPLATES.map((t) => {
                  const active = t.id === selectedRole;
                  return (
                    <button
                      key={t.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      onClick={() => setSelectedRole(t.id)}
                      className={`cursor-pointer whitespace-nowrap rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                        active
                          ? 'border-[#93C5FD] bg-[#1D4ED8] text-white'
                          : 'border-white/15 text-[#CBD5E1] hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {t.label}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <p className="text-xs text-[#94A3B8]">
                  Subject: <span className="text-white">{template.subject}</span>
                </p>
                <p className="mt-3 whitespace-pre-line font-sans text-sm leading-relaxed text-[#E2E8F0]">
                  {template.body}
                </p>
              </div>

              <div className="mt-6">
                <a
                  href={mailtoHref}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:bg-[#EFF6FF] sm:w-auto"
                >
                  <Mail className="h-4 w-4" />
                  Open email draft
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
