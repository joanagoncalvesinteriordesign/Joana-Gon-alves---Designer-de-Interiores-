import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  Language,
  PROJECT_CATEGORIES,
  PortfolioProject,
  ProjectCategory,
  SiteContent,
} from '../../types/site';

interface PortfolioSectionProps {
  content: SiteContent;
  projects: PortfolioProject[];
  lang: Language;
  sectionIndex?: string;
  onSelectProject: (project: PortfolioProject) => void;
}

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

const PortfolioCard: React.FC<{
  project: PortfolioProject;
  lang: Language;
  onClick: () => void;
}> = ({ project, lang, onClick }) => {
  const [imgError, setImgError] = useState(false);
  const division =
    lang === 'en' && project.divisionEn ? project.divisionEn : project.division;
  const title = lang === 'en' && project.titleEn ? project.titleEn : project.title;
  const catLabel = lang === 'en' ? CATEGORY_EN[project.category] : project.category;

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
      type="button"
      onClick={onClick}
      className="group text-left bg-[#F7F1E7] border border-[var(--cv-border)] hover:border-[var(--cv-heading)] transition-colors flex flex-col overflow-hidden cursor-pointer"
    >
      <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--cv-surface)]">
        {!imgError ? (
          <img
            src={project.coverImage}
            alt={`${division} — ${title}`}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center p-6 text-xs uppercase tracking-[0.2em] text-[var(--cv-text)]">
            {division}
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col justify-between w-full">
        <div>
          <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--cv-accent)] font-semibold mb-2">
            {catLabel}
            {project.date ? ` · ${project.date}` : ''}
          </p>
          <h3 className="text-base md:text-lg font-semibold text-[var(--cv-heading)] leading-snug">
            {title}
          </h3>
        </div>

        <div className="mt-5 pt-4 border-t border-[var(--cv-border)] flex items-center justify-between text-xs uppercase tracking-[0.14em] text-[var(--cv-text)] group-hover:text-[var(--cv-heading)]">
          <span>
            {project.gallery.length}{' '}
            {project.gallery.length === 1
              ? lang === 'en'
                ? 'media item'
                : 'elemento'
              : lang === 'en'
                ? 'media items'
                : 'elementos'}
          </span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </motion.button>
  );
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  content,
  projects,
  lang,
  sectionIndex = '07',
  onSelectProject,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ProjectCategory>('all');
  const publishedProjects = useMemo(
    () => projects.filter((p) => p.published),
    [projects]
  );

  if (publishedProjects.length === 0) {
    return null;
  }

  const t = content.translations[lang];
  const filtered =
    selectedCategory === 'all'
      ? publishedProjects
      : publishedProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="portfolio" className="border-t border-[var(--cv-border)] bg-[var(--cv-bg)] py-16 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[var(--cv-accent)] font-semibold mb-2 tabular-nums">
              {sectionIndex}
            </p>
            <h2 className="font-editorial-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.14em] text-[var(--cv-heading)] mb-3 [text-wrap:balance]">
              {t.sectionPortfolioTitle ||
                (lang === 'en' ? 'Interior Design Portfolio' : 'Portfólio de Interiores')}
            </h2>
            <p className="text-sm md:text-base text-[var(--cv-text)] leading-[1.7]">
              {t.sectionPortfolioSubtitle}
            </p>
          </div>
        </div>

        {/* Category filter bar */}
        <div
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[var(--cv-border)]"
          role="tablist"
          aria-label={lang === 'en' ? 'Filter by category' : 'Filtrar por categoria'}
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'all'}
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-[var(--cv-heading)] text-white border-[var(--cv-heading)]'
                : 'bg-[#F7F1E7] text-[var(--cv-text)] border-[var(--cv-border)] hover:border-[var(--cv-heading)]'
            }`}
          >
            {t.filterAll || (lang === 'en' ? 'All' : 'Todos')}
          </button>

          {PROJECT_CATEGORIES.map((cat) => {
            const label = lang === 'en' ? CATEGORY_EN[cat] : cat;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.14em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[var(--cv-heading)] text-white border-[var(--cv-heading)]'
                    : 'bg-[#F7F1E7] text-[var(--cv-text)] border-[var(--cv-border)] hover:border-[var(--cv-heading)]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((project) => (
              <PortfolioCard
                key={project.id}
                project={project}
                lang={lang}
                onClick={() => onSelectProject(project)}
              />
            ))}
          </div>
        ) : (
          <div className="border border-[var(--cv-border)] bg-[var(--cv-surface)] p-10 text-center">
            <p className="text-sm text-[var(--cv-text)]">
              {lang === 'en'
                ? 'No published projects in this category yet.'
                : 'Ainda não existem projetos publicados nesta categoria.'}
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
