import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Language, PortfolioProject, ProjectCategory, SiteContent } from '../../types/site';

const CATEGORY_EN: Record<ProjectCategory, string> = {
  'Salas de estar': 'Living Rooms',
  'Salas de jantar': 'Dining Rooms',
  Cozinhas: 'Kitchens',
  Quartos: 'Bedrooms',
  Escritório: 'Office',
  'Mobiliário personalizado': 'Custom Furniture',
  'Visualização 3D': '3D Visualization',
  'Outros projetos': 'Other Projects',
};

interface RoomHighlightsSectionProps {
  content: SiteContent;
  projects: PortfolioProject[];
  lang: Language;
  onSelectProject: (project: PortfolioProject) => void;
}

const DivisionSpotlightCard: React.FC<{
  project: PortfolioProject;
  index: number;
  lang: Language;
  onSelect: () => void;
  ctaLabel: string;
}> = ({ project, index, lang, onSelect, ctaLabel }) => {
  const [imgError, setImgError] = useState(false);
  const [secondaryError, setSecondaryError] = useState(false);
  const isReversed = index % 2 === 1;

  const division =
    lang === 'en' && project.divisionEn ? project.divisionEn : project.division;
  const title = lang === 'en' && project.titleEn ? project.titleEn : project.title;
  const description =
    lang === 'en' && project.descriptionEn ? project.descriptionEn : project.description;
  const materials =
    lang === 'en' && project.specs?.materialsEn
      ? project.specs.materialsEn
      : project.specs?.materials;
  const lighting =
    lang === 'en' && project.specs?.lightingEn
      ? project.specs.lightingEn
      : project.specs?.lighting;
  const secondaryItem = project.gallery.find((g) => g.url !== project.coverImage);

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className="border-t border-[var(--cv-border)] pt-12 md:pt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch"
    >
      {/* Typographic Room Column */}
      <div
        className={`lg:col-span-5 flex flex-col justify-between ${
          isReversed ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div>
          <div className="flex items-baseline gap-4 mb-4">
            <span className="text-xs uppercase tracking-[0.22em] text-[var(--cv-accent)] tabular-nums font-semibold">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="text-xs uppercase tracking-[0.18em] text-[var(--cv-text)]">
              {lang === 'en' ? CATEGORY_EN[project.category] : project.category}
              {project.date ? ` · ${project.date}` : ''}
            </span>
          </div>

          <h3 className="font-editorial-display text-3xl sm:text-4xl font-bold uppercase tracking-[0.08em] text-[var(--cv-heading)] mb-3 [text-wrap:balance]">
            {division}
          </h3>
          <p className="text-base font-medium text-[var(--cv-heading)] mb-4">{title}</p>
          {description && (
            <p className="text-sm md:text-base text-[var(--cv-text)] leading-[1.7] max-w-[55ch] mb-6">
              {description}
            </p>
          )}
        </div>

        <div className="space-y-4">
          {(materials || lighting) && (
            <div className="border-t border-[var(--cv-border)] pt-4 space-y-2 text-xs text-[var(--cv-text)]">
              {materials && (
                <p>
                  <span className="uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)]">
                    {lang === 'en' ? 'Materials' : 'Materiais'}:{' '}
                  </span>
                  <span>{materials}</span>
                </p>
              )}
              {lighting && (
                <p>
                  <span className="uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)]">
                    {lang === 'en' ? 'Lighting' : 'Iluminação'}:{' '}
                  </span>
                  <span>{lighting}</span>
                </p>
              )}
            </div>
          )}

          <div className="flex items-center justify-between gap-4 pt-2">
            <button
              type="button"
              onClick={onSelect}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-[0.16em] bg-[var(--cv-heading)] text-white hover:bg-[#444444] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
            <span className="text-xs text-[var(--cv-accent)] tabular-nums">
              {project.gallery.length}{' '}
              {project.gallery.length === 1
                ? lang === 'en'
                  ? 'view'
                  : 'imagem'
                : lang === 'en'
                  ? 'views'
                  : 'imagens'}
            </span>
          </div>
        </div>
      </div>

      {/* Media Column */}
      <div
        className={`lg:col-span-7 grid grid-cols-1 ${
          secondaryItem ? 'sm:grid-cols-12' : ''
        } gap-4 ${isReversed ? 'lg:order-1' : 'lg:order-2'}`}
      >
        <button
          type="button"
          onClick={onSelect}
          className={`group relative overflow-hidden bg-[var(--cv-surface)] border border-[var(--cv-border)] text-left cursor-pointer ${
            secondaryItem ? 'sm:col-span-8 aspect-[4/3]' : 'aspect-[16/10]'
          }`}
        >
          {!imgError ? (
            <img
              src={project.coverImage}
              alt={`${division} — ${title}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 text-xs uppercase tracking-[0.2em] text-[var(--cv-text)]">
              {division}
            </div>
          )}
        </button>

        {secondaryItem && (
          <button
            type="button"
            onClick={onSelect}
            className="group relative overflow-hidden bg-[var(--cv-surface)] border border-[var(--cv-border)] sm:col-span-4 aspect-[4/3] sm:aspect-auto cursor-pointer"
          >
            {!secondaryError && secondaryItem.mediaType !== 'video' ? (
              <img
                src={secondaryItem.url}
                alt={
                  lang === 'en' && secondaryItem.captionEn
                    ? secondaryItem.captionEn
                    : secondaryItem.caption || division
                }
                loading="lazy"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => setSecondaryError(true)}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-4 text-xs uppercase tracking-[0.16em] text-[var(--cv-text)]">
                {division}
              </div>
            )}
          </button>
        )}
      </div>
    </motion.article>
  );
};

export const RoomHighlightsSection: React.FC<RoomHighlightsSectionProps> = ({
  content,
  projects,
  lang,
  onSelectProject,
}) => {
  const publishedProjects = projects.filter((p) => p.published);
  const featured = publishedProjects.filter((p) => p.featured);
  const displayList = featured.length > 0 ? featured : publishedProjects;

  if (displayList.length === 0) return null;

  const t = content.translations[lang];

  return (
    <section
      id="destaques"
      className="border-t border-[var(--cv-border)] bg-[var(--cv-surface)] py-16 md:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="max-w-2xl mb-12 md:mb-16">
          <p className="text-xs uppercase tracking-[0.22em] text-[var(--cv-accent)] font-semibold mb-2">
            {t.sectionRoomHighlightsKicker ||
              (lang === 'en' ? 'Architectural Spaces' : 'Ambientes em Destaque')}
          </p>
          <h2 className="font-editorial-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.14em] text-[var(--cv-heading)] mb-4 [text-wrap:balance]">
            {t.sectionRoomHighlightsTitle ||
              (lang === 'en' ? 'Featured Divisions' : 'Destaques por Divisão')}
          </h2>
          <p className="text-sm md:text-base text-[var(--cv-text)] leading-[1.7]">
            {t.sectionRoomHighlightsSubtitle}
          </p>
        </div>

        <div className="space-y-14 md:space-y-20">
          {displayList.map((project, idx) => (
            <DivisionSpotlightCard
              key={project.id}
              project={project}
              index={idx}
              lang={lang}
              onSelect={() => onSelectProject(project)}
              ctaLabel={t.viewProject || (lang === 'en' ? 'View project' : 'Ver projeto')}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
