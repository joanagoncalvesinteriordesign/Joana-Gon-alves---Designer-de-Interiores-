import React from 'react';
import { Language, SiteContent } from '../../types/site';

interface PublicFooterProps {
  content: SiteContent;
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenPdfModal: () => void;
}

export const PublicFooter: React.FC<PublicFooterProps> = ({
  content,
  lang,
  onChangeLang,
  onOpenPdfModal,
}) => {
  const year = new Date().getFullYear();
  const t = content.translations[lang];

  return (
    <footer className="border-t border-[var(--cv-border)] bg-[var(--cv-surface)] py-10">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="text-[var(--cv-heading)]">
          <p className="text-xs uppercase tracking-[0.2em] font-semibold">
            {content.profile.fullName}
          </p>
          <p className="text-xs mt-1 text-[var(--cv-text)]">
            © {year} ·{' '}
            {t.footerTagline ||
              (lang === 'en' ? content.profile.professionalTitleEn : content.profile.professionalTitle)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-xs uppercase tracking-[0.15em] text-[var(--cv-heading)]">
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="hover:underline underline-offset-4 cursor-pointer"
          >
            {lang === 'en' ? 'Export PDF' : 'Exportar PDF'}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onChangeLang('pt')}
              className={`cursor-pointer ${lang === 'pt' ? 'font-bold underline underline-offset-4' : 'opacity-80 hover:opacity-100'}`}
            >
              PT
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              className={`cursor-pointer ${lang === 'en' ? 'font-bold underline underline-offset-4' : 'opacity-80 hover:opacity-100'}`}
            >
              EN
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
