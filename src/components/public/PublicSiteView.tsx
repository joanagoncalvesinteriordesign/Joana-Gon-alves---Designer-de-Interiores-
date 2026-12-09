import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Language, PortfolioProject, SectionKey, SiteContent } from '../../types/site';
import { ContactSection } from './ContactSection';
import {
  AboutSection,
  CertificationsSection,
  CustomSectionsBlock,
  EducationSection,
  ExperienceSection,
  SkillsSection,
  SoftwareSection,
} from './CvSections';
import { HeroSection } from './HeroSection';
import { PdfExportModal } from './PdfExportModal';
import { PortfolioSection } from './PortfolioSection';
import { ProjectModal } from './ProjectModal';
import { PublicFooter } from './PublicFooter';
import { PublicHeader } from './PublicHeader';
import { RoomHighlightsSection } from './RoomHighlightsSection';

interface PublicSiteViewProps {
  content: SiteContent;
  projects: PortfolioProject[];
}

export const PublicSiteView: React.FC<PublicSiteViewProps> = ({
  content,
  projects,
}) => {
  const [lang, setLang] = useState<Language>('pt');
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);
  const [pdfModalOpen, setPdfModalOpen] = useState(false);

  const publishedProjects = projects.filter((p) => p.published);
  const hasPublishedProjects = publishedProjects.length > 0;

  // Apply dynamic theme tokens from Appearance settings
  useEffect(() => {
    const root = document.documentElement;
    const app = content.appearance;
    root.style.setProperty('--cv-bg', app.backgroundColor || '#EFE6D8');
    root.style.setProperty('--cv-surface', app.surfaceColor || '#E7DDD0');
    root.style.setProperty('--cv-accent', app.accentColor || '#736C61');
    root.style.setProperty('--cv-text', app.textColor || '#4A4742');
    root.style.setProperty('--cv-heading', app.headingColor || '#262421');

    const mapFont = (font: string) => {
      if (font === 'Cormorant Garamond') return "'Cormorant Garamond', Georgia, serif";
      if (font === 'Plus Jakarta Sans') return "'Plus Jakarta Sans', sans-serif";
      return "'Jost', sans-serif";
    };
    root.style.setProperty('--cv-font-display', mapFont(app.displayFont));
    root.style.setProperty('--cv-font-body', mapFont(app.bodyFont));
  }, [content.appearance]);

  // Apply dynamic SEO tags
  useEffect(() => {
    if (content.seo.title) {
      document.title = content.seo.title;
    }
    const setMeta = (selector: string, val: string) => {
      const el = document.querySelector(selector);
      if (el && val) el.setAttribute('content', val);
    };
    setMeta('meta[name="description"]', content.seo.description);
    setMeta('meta[property="og:title"]', content.seo.ogTitle || content.seo.title);
    setMeta('meta[property="og:description"]', content.seo.ogDescription || content.seo.description);
    setMeta('meta[property="og:image"]', content.seo.ogImage);
    setMeta('meta[name="twitter:title"]', content.seo.ogTitle || content.seo.title);
    setMeta('meta[name="twitter:description"]', content.seo.ogDescription || content.seo.description);
  }, [content.seo]);

  const vis = content.appearance.sectionVisibility;
  const order = content.appearance.sectionOrder;

  const isSectionActive = (key: SectionKey): boolean => {
    if (vis[key] === false) return false;
    switch (key) {
      case 'experience':
        return content.experiences.length > 0;
      case 'education':
        return content.education.length > 0;
      case 'certifications':
        return content.certifications.length > 0;
      case 'skills':
        return content.skills.length > 0;
      case 'software':
        return content.software.length > 0;
      case 'roomHighlights':
      case 'portfolio':
        return hasPublishedProjects;
      default:
        return true;
    }
  };

  let numberedIndex = 0;

  const renderSectionByKey = (key: SectionKey) => {
    if (!isSectionActive(key)) return null;
    const indexLabel =
      key === 'roomHighlights'
        ? undefined
        : String(++numberedIndex).padStart(2, '0');

    switch (key) {
      case 'about':
        return <AboutSection key="about" content={content} lang={lang} sectionIndex={indexLabel} />;
      case 'experience':
        return (
          <ExperienceSection
            key="experience"
            content={content}
            lang={lang}
            sectionIndex={indexLabel}
          />
        );
      case 'education':
        return (
          <EducationSection
            key="education"
            content={content}
            lang={lang}
            sectionIndex={indexLabel}
          />
        );
      case 'certifications':
        return (
          <CertificationsSection
            key="certifications"
            content={content}
            lang={lang}
            sectionIndex={indexLabel}
          />
        );
      case 'skills':
        return <SkillsSection key="skills" content={content} lang={lang} sectionIndex={indexLabel} />;
      case 'software':
        return (
          <SoftwareSection key="software" content={content} lang={lang} sectionIndex={indexLabel} />
        );
      case 'roomHighlights':
        return (
          <RoomHighlightsSection
            key="roomHighlights"
            content={content}
            projects={projects}
            lang={lang}
            onSelectProject={setSelectedProject}
          />
        );
      case 'portfolio':
        return (
          <PortfolioSection
            key="portfolio"
            content={content}
            projects={projects}
            lang={lang}
            sectionIndex={indexLabel}
            onSelectProject={setSelectedProject}
          />
        );
      case 'contacts':
        return (
          <ContactSection
            key="contacts"
            content={content}
            lang={lang}
            sectionIndex={indexLabel}
          />
        );
      default:
        return null;
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[var(--cv-bg)] text-[var(--cv-text)] font-editorial-body">
        <PublicHeader
          content={content}
          lang={lang}
          hasPublishedProjects={hasPublishedProjects}
          onOpenPdfModal={() => setPdfModalOpen(true)}
        />

        <main>
          <HeroSection
            content={content}
            projects={projects}
            lang={lang}
            onChangeLang={setLang}
            onOpenPdfModal={() => setPdfModalOpen(true)}
          />

          {order.map((key) => renderSectionByKey(key))}

          <CustomSectionsBlock sections={content.customSections || []} lang={lang} />
        </main>

        <PublicFooter
          content={content}
          lang={lang}
          onChangeLang={setLang}
          onOpenPdfModal={() => setPdfModalOpen(true)}
        />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          lang={lang}
        />

        <PdfExportModal
          open={pdfModalOpen}
          onClose={() => setPdfModalOpen(false)}
          content={content}
          projects={projects}
          lang={lang}
        />
      </div>
    </MotionConfig>
  );
};
