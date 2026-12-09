import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { Language, SiteContent } from '../../types/site';

interface PublicHeaderProps {
  content: SiteContent;
  lang: Language;
  hasPublishedProjects: boolean;
  onOpenPdfModal: () => void;
}

export const PublicHeader: React.FC<PublicHeaderProps> = ({
  content,
  lang,
  hasPublishedProjects,
  onOpenPdfModal,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const t = content.translations[lang];
  const vis = content.appearance.sectionVisibility;

  const navItems: { href: string; label: string; show: boolean }[] = [
    { href: '#inicio', label: t.navHome || (lang === 'en' ? 'Home' : 'Início'), show: true },
    {
      href: '#sobre',
      label: t.navAbout || (lang === 'en' ? 'About' : 'Sobre'),
      show: vis.about !== false,
    },
    {
      href: '#percurso',
      label: t.navExperience || (lang === 'en' ? 'Experience' : 'Percurso'),
      show:
        vis.experience !== false ||
        vis.education !== false ||
        vis.certifications !== false,
    },
    {
      href: '#portfolio',
      label: t.navPortfolio || (lang === 'en' ? 'Portfolio' : 'Portfólio'),
      show: hasPublishedProjects && (vis.portfolio !== false || vis.roomHighlights !== false),
    },
    {
      href: '#contactos',
      label: t.navContacts || (lang === 'en' ? 'Contact' : 'Contactos'),
      show: vis.contacts !== false,
    },
  ].filter((item) => item.show);

  return (
    <header className="sticky top-0 z-40 bg-[var(--cv-bg)]/95 backdrop-blur-sm border-b border-[var(--cv-border)]">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#inicio"
          className="font-editorial-display text-sm md:text-base font-bold uppercase tracking-[0.22em] text-[var(--cv-heading)] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#555555]"
        >
          {content.profile.fullName}
        </a>

        {/* Zone 2: 4-5 Single-line Nav Links */}
        <nav
          aria-label={lang === 'en' ? 'Primary navigation' : 'Navegação principal'}
          className="hidden md:flex items-center gap-7"
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs uppercase tracking-[0.16em] text-[var(--cv-text)] hover:text-[var(--cv-heading)] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[var(--cv-heading)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenPdfModal}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs uppercase tracking-[0.14em] bg-[var(--cv-heading)] text-white hover:bg-[#444444] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#555555]"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{lang === 'en' ? 'Download CV' : 'Descarregar CV'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="md:hidden p-2.5 text-[var(--cv-heading)] hover:bg-[var(--cv-surface)] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[var(--cv-border)] bg-[var(--cv-bg)] px-6 py-5 space-y-4">
          <nav className="flex flex-col space-y-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="text-xs uppercase tracking-[0.18em] text-[var(--cv-heading)] py-2 border-b border-[var(--cv-border)]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPdfModal();
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs uppercase tracking-[0.14em] bg-[var(--cv-heading)] text-white cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{t.btnDownloadPdf || 'Descarregar CV em PDF'}</span>
          </button>
        </div>
      )}
    </header>
  );
};
