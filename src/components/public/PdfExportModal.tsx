import React, { useEffect, useState } from 'react';
import { Download, FileText, Sparkles, X } from 'lucide-react';
import { ORIGINAL_CV_PDF_URL } from '../../data/defaultSiteData';
import { generateAtsCvPdf, generateEditorialCvPdf } from '../../lib/pdfExport';
import { Language, PortfolioProject, SiteContent } from '../../types/site';

interface PdfExportModalProps {
  open: boolean;
  onClose: () => void;
  content: SiteContent;
  projects: PortfolioProject[];
  lang: Language;
}

export const PdfExportModal: React.FC<PdfExportModalProps> = ({
  open,
  onClose,
  content,
  projects,
  lang,
}) => {
  const [generating, setGenerating] = useState<'editorial' | 'ats' | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const t = content.translations[lang];

  const handleEditorial = async () => {
    setGenerating('editorial');
    try {
      await generateEditorialCvPdf(content, projects, lang);
    } finally {
      setGenerating(null);
      onClose();
    }
  };

  const handleAts = () => {
    setGenerating('ats');
    try {
      generateAtsCvPdf(content, projects, lang);
    } finally {
      setGenerating(null);
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg bg-[#F7F1E7] border border-[var(--cv-border)] p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={lang === 'en' ? 'Close' : 'Fechar'}
          className="absolute top-5 right-5 p-2 text-[var(--cv-text)] hover:text-[var(--cv-heading)] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <p className="text-xs uppercase tracking-[0.2em] text-[var(--cv-accent)] font-semibold mb-2">
          {lang === 'en' ? 'Curriculum Vitae PDF' : 'Currículo em PDF'}
        </p>
        <h2
          id="pdf-modal-title"
          className="text-2xl font-semibold tracking-tight text-[var(--cv-heading)] mb-2"
        >
          {t.btnDownloadPdf || 'Descarregar CV em PDF'}
        </h2>
        <p className="text-sm text-[var(--cv-text)] leading-relaxed mb-6">
          {lang === 'en'
            ? 'Download the original PDF curriculum or generate an up-to-date A4 PDF from published data.'
            : 'Descarregue o currículo original em PDF ou gere uma versão atualizada em formato A4 vertical.'}
        </p>

        <div className="space-y-3">
          <a
            href={content.profile.cvPdfUrl || ORIGINAL_CV_PDF_URL}
            download="Curriculo_Joana_Goncalves.pdf"
            onClick={() => onClose()}
            className="w-full text-left p-5 border border-[var(--cv-heading)] bg-[var(--cv-surface)] hover:bg-[#EFEFEF] transition-colors flex items-start gap-4 cursor-pointer"
          >
            <Download className="w-5 h-5 text-[var(--cv-heading)] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-[var(--cv-heading)]">
                {lang === 'en'
                  ? 'Original Curriculum Vitae (PDF)'
                  : 'Currículo Original (PDF)'}
              </div>
              <p className="text-xs text-[var(--cv-text)] mt-1 leading-relaxed">
                {lang === 'en'
                  ? 'Exact original A4 PDF document with original layout and portrait.'
                  : 'Documento PDF original em A4 com o layout e fotografia originais.'}
              </p>
            </div>
          </a>

          <button
            type="button"
            disabled={generating !== null}
            onClick={handleEditorial}
            className="w-full text-left p-5 border border-[var(--cv-border)] hover:border-[var(--cv-heading)] bg-[#FAF6EE] transition-colors flex items-start gap-4 cursor-pointer disabled:opacity-60"
          >
            <Sparkles className="w-5 h-5 text-[var(--cv-heading)] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-[var(--cv-heading)]">
                {t.pdfEditorialLabel || 'CV Editorial (A4 Identidade Visual)'}
              </div>
              <p className="text-xs text-[var(--cv-text)] mt-1 leading-relaxed">
                {lang === 'en'
                  ? 'Two-column layout preserving the original CV visual identity, circular portrait, and architectural grey geometry.'
                  : 'Composição de duas colunas fiel à identidade visual do currículo original, gerada dinamicamente.'}
              </p>
              {generating === 'editorial' && (
                <p className="text-xs font-medium text-[var(--cv-heading)] mt-2">
                  {lang === 'en' ? 'Generating PDF...' : 'A gerar PDF editorial...'}
                </p>
              )}
            </div>
          </button>

          <button
            type="button"
            disabled={generating !== null}
            onClick={handleAts}
            className="w-full text-left p-5 border border-[var(--cv-border)] hover:border-[var(--cv-heading)] bg-[#FAF6EE] transition-colors flex items-start gap-4 cursor-pointer disabled:opacity-60"
          >
            <FileText className="w-5 h-5 text-[var(--cv-heading)] shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-semibold text-[var(--cv-heading)]">
                {t.pdfAtsLabel || 'CV Simplificado (A4 Formato ATS)'}
              </div>
              <p className="text-xs text-[var(--cv-text)] mt-1 leading-relaxed">
                {lang === 'en'
                  ? 'Single-column layout with selectable text, optimized for Applicant Tracking Systems (ATS).'
                  : 'Estrutura linear de uma coluna com texto selecionável, otimizada para sistemas de recrutamento ATS.'}
              </p>
              {generating === 'ats' && (
                <p className="text-xs font-medium text-[var(--cv-heading)] mt-2">
                  {lang === 'en' ? 'Generating ATS PDF...' : 'A gerar PDF ATS...'}
                </p>
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
