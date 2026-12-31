import { Download, ExternalLink, X } from 'lucide-react';
import { useEffect } from 'react';
import { PROFILE, RESUME_PDF_PATH } from '../data/portfolioData';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 lg:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
    >
      <button
        type="button"
        aria-label="Close resume viewer"
        onClick={onClose}
        className="animate-fade-in absolute inset-0 cursor-pointer bg-[#0F172A]/50 backdrop-blur-[2px]"
      />

      <div className="animate-lift-in relative z-10 flex h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-2xl">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E2E8F0] px-6 py-4">
          <div>
            <h2
              id="resume-modal-title"
              className="font-display text-lg font-semibold text-[#0F172A]"
            >
              {PROFILE.name} — Curriculum Vitae
            </h2>
            <p className="text-xs text-[#64748B]">
              Senior Data Analyst &amp; Analytics Engineering · PDF Document
            </p>
          </div>
          <div className="flex items-center gap-2">
            <a
              href={RESUME_PDF_PATH}
              download="Elvis_Otwoma_Resume.pdf"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md bg-[#0F172A] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Download className="h-3.5 w-3.5" />
              Download PDF
            </a>
            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border border-[#CBD5E1] px-3 py-2 text-xs font-medium text-[#0F172A] transition-colors hover:border-[#0F172A]"
            >
              Open tab
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume dialog"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E2E8F0] text-[#475569] transition-colors hover:border-[#0F172A] hover:text-[#0F172A]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Embedded PDF */}
        <div className="flex-1 bg-[#F1F5F9]">
          <iframe
            src={RESUME_PDF_PATH}
            title="Elvis Otwoma Resume PDF"
            className="h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
