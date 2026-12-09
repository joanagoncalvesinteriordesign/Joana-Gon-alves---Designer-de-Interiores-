import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Mail } from 'lucide-react';
import { Language, PortfolioProject, SiteContent } from '../../types/site';

interface HeroSectionProps {
  content: SiteContent;
  projects: PortfolioProject[];
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenPdfModal: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  content,
  projects,
  lang,
  onChangeLang,
  onOpenPdfModal,
}) => {
  const [portraitError, setPortraitError] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const t = content.translations[lang];

  const publishedProjects = projects.filter((p) => p.published);
  const leadProject = publishedProjects[0];

  const professionalTitle =
    lang === 'en' ? content.profile.professionalTitleEn : content.profile.professionalTitle;
  const brandSubtitle =
    t.heroBrandSubtitle || (lang === 'en' ? 'Interior Design' : 'Design de Interiores');
  const introText = lang === 'en' ? content.profile.introEn : content.profile.intro;

  return (
    <section id="inicio" className="relative overflow-hidden bg-[var(--cv-bg)]">
      {/* Subtle language switcher bar */}
      <div className="max-w-[1200px] mx-auto px-6 md:px-10 pt-6 flex items-center justify-between gap-4">
        <span className="text-xs uppercase tracking-[0.2em] text-[var(--cv-accent)] truncate">
          {content.contacts.showLocation && content.contacts.location
            ? content.contacts.location
            : t.heroKicker || (lang === 'en' ? 'Interior Design' : 'Design de Interiores')}
        </span>
        <div
          className="inline-flex items-center border border-[var(--cv-border)] bg-[var(--cv-surface)] p-0.5 shrink-0"
          role="group"
          aria-label={lang === 'en' ? 'Language selector' : 'Seletor de idioma'}
        >
          <button
            type="button"
            onClick={() => onChangeLang('pt')}
            className={`px-3 py-1 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
              lang === 'pt'
                ? 'bg-[var(--cv-heading)] text-white font-medium'
                : 'text-[var(--cv-text)] hover:text-[var(--cv-heading)]'
            }`}
          >
            PT
          </button>
          <button
            type="button"
            onClick={() => onChangeLang('en')}
            className={`px-3 py-1 text-xs uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
              lang === 'en'
                ? 'bg-[var(--cv-heading)] text-white font-medium'
                : 'text-[var(--cv-text)] hover:text-[var(--cv-heading)]'
            }`}
          >
            EN
          </button>
        </div>
      </div>

      <div className="relative max-w-[1200px] mx-auto px-6 md:px-10 pt-8 pb-16 md:py-20">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          {/* Left 7 columns: Reference Emblem + Golden Card Typography Lockup + Intro + CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 sm:gap-7 mb-9">
                {/* Reference Emblem Only */}
                <div className="relative w-16 sm:w-24 md:w-[112px] aspect-[192/214] overflow-hidden shrink-0">
                  {!portraitError && content.profile.photoUrl ? (
                    <img
                      src={content.profile.photoUrl}
                      alt={`${content.profile.fullName} — ${professionalTitle}`}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-[var(--cv-surface)] text-[#A88230] text-xl font-brand-serif tracking-widest">
                      JG
                    </div>
                  )}
                </div>

                {/* Right-side Golden Typography matching card */}
                <div className="inline-block min-w-0 max-w-full">
                  <h1 className="font-brand-serif text-[16px] sm:text-2xl xl:text-[1.78rem] font-bold uppercase tracking-[0.1em] sm:tracking-[0.14em] text-[#A88230] leading-[1.18] whitespace-nowrap">
                    {content.profile.fullName}
                  </h1>
                  <div className="mt-2 sm:mt-2.5 flex items-center gap-2.5 sm:gap-4">
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-[#A88230]/75"
                    />
                    <p className="font-brand-subtitle text-[9px] sm:text-[11px] font-light uppercase tracking-[0.2em] sm:tracking-[0.34em] text-[#A88230] whitespace-nowrap">
                      {brandSubtitle}
                    </p>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-[#A88230]/75"
                    />
                  </div>
                </div>
              </div>

              <p className="text-base md:text-lg text-[var(--cv-text)] leading-[1.7] max-w-[60ch] mb-10">
                {introText}
              </p>
            </div>

            {/* Action Controls */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#percurso"
                className="inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.15em] bg-[var(--cv-heading)] text-white hover:bg-[#444444] transition-colors whitespace-nowrap shrink-0"
              >
                <span>{t.btnViewCv || 'Ver currículo'}</span>
                <ArrowDownRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>

              {publishedProjects.length > 0 && (
                <a
                  href="#destaques"
                  className="inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.15em] border border-[var(--cv-heading)] text-[var(--cv-heading)] hover:bg-[var(--cv-surface)] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>{t.btnExplorePortfolio || 'Explorar portfólio'}</span>
                </a>
              )}

              <button
                type="button"
                onClick={onOpenPdfModal}
                className="inline-flex items-center gap-2 px-5 py-3 text-xs uppercase tracking-[0.15em] border border-[var(--cv-border)] text-[var(--cv-text)] hover:border-[var(--cv-heading)] hover:text-[var(--cv-heading)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t.btnDownloadPdf || 'Descarregar CV em PDF'}</span>
              </button>

              {content.appearance.sectionVisibility.contacts !== false && (
                <a
                  href="#contactos"
                  className="inline-flex items-center gap-2 px-4 py-3 text-xs uppercase tracking-[0.15em] text-[var(--cv-text)] hover:text-[var(--cv-heading)] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t.btnContact || 'Contactar'}</span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Right 5 columns: Editorial Interior Preview Anchor */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col"
          >
            {leadProject ? (
              <a
                href="#destaques"
                className="group block flex-1 flex flex-col border border-[var(--cv-border)] bg-[var(--cv-surface)] overflow-hidden"
              >
                <div className="relative flex-1 min-h-[280px] lg:min-h-[380px] overflow-hidden bg-[#EAEAEA]">
                  {!heroImgError ? (
                    <img
                      src={leadProject.coverImage}
                      alt={lang === 'en' && leadProject.titleEn ? leadProject.titleEn : leadProject.title}
                      loading="eager"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center p-8 text-center">
                      <span className="text-xs uppercase tracking-[0.2em] text-[var(--cv-text)]">
                        {leadProject.division}
                      </span>
                    </div>
                  )}
                </div>
                <div className="px-5 py-4 bg-[#F7F1E7] border-t border-[var(--cv-border)] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--cv-accent)] font-semibold">
                      {t.heroFeaturedLabel || (lang === 'en' ? 'Featured Interior' : 'Projeto em Destaque')} ·{' '}
                      {lang === 'en' && leadProject.divisionEn
                        ? leadProject.divisionEn
                        : leadProject.division}
                    </p>
                    <p className="text-sm font-medium text-[var(--cv-heading)] truncate mt-0.5">
                      {lang === 'en' && leadProject.titleEn
                        ? leadProject.titleEn
                        : leadProject.title}
                    </p>
                  </div>
                  <ArrowDownRight
                    className="w-4 h-4 text-[var(--cv-text)] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ) : (
              <div className="flex-1 min-h-[280px] border border-[var(--cv-border)] bg-[var(--cv-surface)] p-8 flex flex-col justify-between">
                <p className="text-xs uppercase tracking-[0.2em] text-[var(--cv-accent)] font-semibold">
                  {professionalTitle}
                </p>
                <p className="font-editorial-serif italic text-2xl text-[var(--cv-heading)] leading-relaxed">
                  “{lang === 'en' ? content.profile.bioEn : content.profile.bio}”
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
