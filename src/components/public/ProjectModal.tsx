import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Language, MediaItemType, PortfolioProject, ProjectCategory } from '../../types/site';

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

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  lang: Language;
}

const MEDIA_LABELS_PT: Record<MediaItemType, string> = {
  render: 'Render 3D',
  photo: 'Fotografia',
  plan: 'Planta Técnica',
  axonometric: 'Axonométrica',
  moodboard: 'Moodboard',
  video: 'Vídeo',
};

const MEDIA_LABELS_EN: Record<MediaItemType, string> = {
  render: '3D Render',
  photo: 'Photography',
  plan: 'Floor Plan',
  axonometric: 'Axonometric',
  moodboard: 'Moodboard',
  video: 'Video',
};

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose, lang }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight' && project.gallery.length > 1) {
        setActiveIndex((prev) => (prev + 1) % project.gallery.length);
      }
      if (e.key === 'ArrowLeft' && project.gallery.length > 1) {
        setActiveIndex((prev) => (prev - 1 + project.gallery.length) % project.gallery.length);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose]);

  if (!project) return null;

  const mediaList =
    project.gallery.length > 0
      ? project.gallery
      : [
          {
            id: 'cover',
            url: project.coverImage,
            mediaType: 'render' as MediaItemType,
            caption: project.title,
            captionEn: project.titleEn,
          },
        ];

  const current = mediaList[Math.min(activeIndex, mediaList.length - 1)];
  const title = lang === 'en' && project.titleEn ? project.titleEn : project.title;
  const description =
    lang === 'en' && project.descriptionEn ? project.descriptionEn : project.description;
  const caption =
    lang === 'en' && current.captionEn ? current.captionEn : current.caption;
  const mediaLabel =
    lang === 'en'
      ? MEDIA_LABELS_EN[current.mediaType]
      : MEDIA_LABELS_PT[current.mediaType];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl bg-[#F7F1E7] border border-[var(--cv-border)] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="px-6 py-4 border-b border-[var(--cv-border)] flex items-center justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--cv-accent)] font-semibold">
              {lang === 'en' ? CATEGORY_EN[project.category] : project.category}
              {project.date ? ` · ${project.date}` : ''}
            </p>
            <h2
              id="project-modal-title"
              className="text-lg sm:text-xl font-semibold text-[var(--cv-heading)] truncate"
            >
              {title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={lang === 'en' ? 'Close' : 'Fechar'}
            className="p-2 text-[var(--cv-text)] hover:text-[var(--cv-heading)] hover:bg-[var(--cv-surface)] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Viewer */}
          <div className="lg:col-span-8 bg-[#161616] relative flex items-center justify-center min-h-[280px] sm:min-h-[420px] max-h-[65vh]">
            {current.mediaType === 'video' ? (
              <video
                src={current.url}
                controls
                className="w-full h-full max-h-[65vh] object-contain"
              />
            ) : (
              <img
                src={current.url}
                alt={caption || title}
                referrerPolicy="no-referrer"
                className="w-full h-full max-h-[65vh] object-contain"
              />
            )}

            {mediaList.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label={lang === 'en' ? 'Previous image' : 'Imagem anterior'}
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + mediaList.length) % mediaList.length)
                  }
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/90 text-[#1F1F1F] hover:bg-white cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  aria-label={lang === 'en' ? 'Next image' : 'Imagem seguinte'}
                  onClick={() => setActiveIndex((prev) => (prev + 1) % mediaList.length)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 bg-white/90 text-[#1F1F1F] hover:bg-white cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Datasheet */}
          <div className="lg:col-span-4 p-6 md:p-7 flex flex-col justify-between bg-[#F7F1E7] border-t lg:border-t-0 lg:border-l border-[var(--cv-border)]">
            <div className="space-y-5">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-[var(--cv-accent)] font-semibold mb-1">
                  {mediaLabel} · <span className="tabular-nums">{activeIndex + 1}/{mediaList.length}</span>
                </p>
                {caption && (
                  <p className="text-sm text-[var(--cv-heading)] leading-relaxed">{caption}</p>
                )}
              </div>

              {description && (
                <div className="border-t border-[var(--cv-border)] pt-4">
                  <p className="text-xs uppercase tracking-[0.16em] font-semibold text-[var(--cv-heading)] mb-2">
                    {lang === 'en' ? 'Concept' : 'Memória Descritiva'}
                  </p>
                  <p className="text-sm text-[var(--cv-text)] leading-[1.65]">{description}</p>
                </div>
              )}

              {project.specs && (
                <dl className="border-t border-[var(--cv-border)] pt-4 space-y-3 text-xs">
                  {(project.specs.materials || project.specs.materialsEn) && (
                    <div>
                      <dt className="uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)]">
                        {lang === 'en' ? 'Materials' : 'Materiais'}
                      </dt>
                      <dd className="text-[var(--cv-text)] mt-0.5">
                        {lang === 'en' && project.specs.materialsEn
                          ? project.specs.materialsEn
                          : project.specs.materials}
                      </dd>
                    </div>
                  )}
                  {(project.specs.lighting || project.specs.lightingEn) && (
                    <div>
                      <dt className="uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)]">
                        {lang === 'en' ? 'Lighting' : 'Iluminação'}
                      </dt>
                      <dd className="text-[var(--cv-text)] mt-0.5">
                        {lang === 'en' && project.specs.lightingEn
                          ? project.specs.lightingEn
                          : project.specs.lighting}
                      </dd>
                    </div>
                  )}
                  {project.specs.area && (
                    <div>
                      <dt className="uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)]">
                        {lang === 'en' ? 'Area' : 'Área'}
                      </dt>
                      <dd className="text-[var(--cv-text)] mt-0.5">{project.specs.area}</dd>
                    </div>
                  )}
                  {project.specs.software && (
                    <div>
                      <dt className="uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)]">
                        Software
                      </dt>
                      <dd className="text-[var(--cv-text)] mt-0.5">{project.specs.software}</dd>
                    </div>
                  )}
                  {project.specs.location && (
                    <div>
                      <dt className="uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)]">
                        {lang === 'en' ? 'Location' : 'Localização'}
                      </dt>
                      <dd className="text-[var(--cv-text)] mt-0.5">{project.specs.location}</dd>
                    </div>
                  )}
                </dl>
              )}
            </div>

            {/* Thumbnail strip */}
            {mediaList.length > 1 && (
              <div className="mt-6 pt-4 border-t border-[var(--cv-border)]">
                <div className="grid grid-cols-4 gap-2">
                  {mediaList.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`aspect-square overflow-hidden border cursor-pointer ${
                        idx === activeIndex
                          ? 'border-[var(--cv-heading)] ring-1 ring-[var(--cv-heading)]'
                          : 'border-[var(--cv-border)] opacity-70 hover:opacity-100'
                      }`}
                    >
                      {item.mediaType === 'video' ? (
                        <div className="w-full h-full bg-[#222222] text-white text-[10px] flex items-center justify-center uppercase">
                          Video
                        </div>
                      ) : (
                        <img
                          src={item.url}
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
