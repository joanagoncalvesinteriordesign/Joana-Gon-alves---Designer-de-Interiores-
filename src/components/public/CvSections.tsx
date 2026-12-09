import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { CustomSection, Language, SiteContent } from '../../types/site';
import { SoftwareLogo } from './SoftwareLogo';

interface SectionProps {
  content: SiteContent;
  lang: Language;
  sectionIndex?: string;
}

const SectionHeading: React.FC<{ kicker?: string; title: string }> = ({ kicker, title }) => (
  <div className="mb-10">
    {kicker && (
      <p className="text-xs uppercase tracking-[0.22em] text-[var(--cv-accent)] font-semibold mb-2 tabular-nums">
        {kicker}
      </p>
    )}
    <h2 className="font-editorial-display text-2xl sm:text-3xl font-semibold uppercase tracking-[0.14em] text-[var(--cv-heading)] [text-wrap:balance]">
      {title}
    </h2>
  </div>
);

const revealProps = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.15 },
  transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
};

export const AboutSection: React.FC<SectionProps> = ({ content, lang, sectionIndex = '01' }) => {
  const t = content.translations[lang];
  const bio = lang === 'en' ? content.profile.bioEn : content.profile.bio;

  return (
    <section id="sobre" className="border-t border-[var(--cv-border)] bg-[var(--cv-surface)] py-16 md:py-24">
      <motion.div
        {...revealProps}
        className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            kicker={sectionIndex}
            title={t.sectionAboutTitle || (lang === 'en' ? 'Personal Profile' : 'Perfil Pessoal')}
          />
        </div>
        <div className="lg:col-span-8">
          <p className="text-lg md:text-xl text-[var(--cv-heading)] leading-[1.75] font-normal max-w-[65ch]">
            {bio}
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export const ExperienceSection: React.FC<SectionProps> = ({
  content,
  lang,
  sectionIndex = '02',
}) => {
  const t = content.translations[lang];
  if (!content.experiences.length) return null;

  return (
    <section id="percurso" className="border-t border-[var(--cv-border)] bg-[var(--cv-bg)] py-16 md:py-24">
      <motion.div
        {...revealProps}
        className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            kicker={sectionIndex}
            title={
              t.sectionExperienceTitle ||
              (lang === 'en' ? 'Professional Experience' : 'Experiência Profissional')
            }
          />
        </div>
        <div className="lg:col-span-8">
          <div className="relative pl-6 md:pl-8 border-l border-[var(--cv-border)] space-y-12">
            {content.experiences.map((exp) => {
              const role = lang === 'en' && exp.roleEn ? exp.roleEn : exp.role;
              const period = lang === 'en' && exp.periodEn ? exp.periodEn : exp.period;
              const desc =
                lang === 'en' && exp.descriptionEn ? exp.descriptionEn : exp.description;

              return (
                <article key={exp.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] md:-left-[37px] top-1.5 w-2.5 h-2.5 rounded-full border border-[var(--cv-heading)] bg-white"
                  />
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                    <h3 className="text-lg font-semibold text-[var(--cv-heading)]">
                      {exp.company}
                    </h3>
                    <span className="text-xs uppercase tracking-[0.16em] text-[var(--cv-accent)] tabular-nums">
                      {period}
                    </span>
                  </div>
                  <p className="text-xs uppercase tracking-[0.16em] italic text-[var(--cv-text)] mb-3">
                    {role}
                  </p>
                  <p className="text-sm md:text-base text-[var(--cv-text)] leading-[1.7] max-w-[68ch]">
                    {desc}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export const EducationSection: React.FC<SectionProps> = ({
  content,
  lang,
  sectionIndex = '03',
}) => {
  const t = content.translations[lang];
  if (!content.education.length) return null;

  return (
    <section id="formacao" className="border-t border-[var(--cv-border)] bg-[var(--cv-surface)] py-16 md:py-20">
      <motion.div
        {...revealProps}
        className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            kicker={sectionIndex}
            title={
              t.sectionEducationTitle ||
              (lang === 'en' ? 'Academic Education' : 'Formação Académica')
            }
          />
        </div>
        <div className="lg:col-span-8 space-y-8">
          {content.education.map((edu) => {
            const program = lang === 'en' && edu.programEn ? edu.programEn : edu.program;
            const grade = lang === 'en' && edu.gradeEn ? edu.gradeEn : edu.grade;
            const desc =
              lang === 'en' && edu.descriptionEn ? edu.descriptionEn : edu.description;

            return (
              <article
                key={edu.id}
                className="bg-[#F7F1E7] border border-[var(--cv-border)] p-7 md:p-8"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-2">
                  <h3 className="text-lg font-semibold text-[var(--cv-heading)]">
                    {edu.institution}
                  </h3>
                  {grade && (
                    <span className="text-xs uppercase tracking-[0.14em] font-semibold text-[var(--cv-heading)] tabular-nums">
                      {grade}
                    </span>
                  )}
                </div>
                <p className="text-xs uppercase tracking-[0.16em] italic text-[var(--cv-accent)] mb-4">
                  {program}
                  {edu.period ? ` · ${edu.period}` : ''}
                </p>
                <p className="text-sm md:text-base text-[var(--cv-text)] leading-[1.7] max-w-[65ch]">
                  {desc}
                </p>
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export const CertificationsSection: React.FC<SectionProps> = ({
  content,
  lang,
  sectionIndex = '04',
}) => {
  const t = content.translations[lang];
  if (!content.certifications.length) return null;

  return (
    <section id="formacao-complementar" className="border-t border-[var(--cv-border)] bg-[var(--cv-bg)] py-16 md:py-20">
      <motion.div
        {...revealProps}
        className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            kicker={sectionIndex}
            title={
              t.sectionCertificationsTitle ||
              (lang === 'en' ? 'Additional Training' : 'Formação Complementar')
            }
          />
        </div>
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {content.certifications.map((cert) => {
            const title = lang === 'en' && cert.titleEn ? cert.titleEn : cert.title;
            const qual =
              lang === 'en' && cert.qualificationEn ? cert.qualificationEn : cert.qualification;

            return (
              <article
                key={cert.id}
                className="border border-[var(--cv-border)] bg-[var(--cv-surface)] p-6 flex flex-col justify-between transition-colors hover:border-[var(--cv-heading)]"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--cv-accent)] font-semibold mb-1.5">
                    {cert.institution} · <span className="tabular-nums">{cert.period}</span>
                  </p>
                  <h3 className="text-base font-semibold text-[var(--cv-heading)] mb-2">
                    {title}
                  </h3>
                  <p className="text-sm text-[var(--cv-text)] tabular-nums">{qual}</p>
                </div>

                {cert.certificateUrl && (
                  <a
                    href={cert.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[var(--cv-heading)] underline underline-offset-4"
                  >
                    <span>{lang === 'en' ? 'View certificate' : 'Consultar certificado'}</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
};

export const SkillsSection: React.FC<SectionProps> = ({
  content,
  lang,
  sectionIndex = '05',
}) => {
  const t = content.translations[lang];
  if (!content.skills.length) return null;

  return (
    <section id="competencias" className="border-t border-[var(--cv-border)] bg-[var(--cv-surface)] py-16 md:py-20">
      <motion.div
        {...revealProps}
        className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            kicker={sectionIndex}
            title={
              t.sectionSkillsTitle ||
              (lang === 'en' ? 'Key Competencies' : 'Competências Relevantes')
            }
          />
        </div>
        <div className="lg:col-span-8">
          <ul className="divide-y divide-[var(--cv-border)] border-y border-[var(--cv-border)] bg-[#F7F1E7]">
            {content.skills.map((skill, idx) => {
              const label = lang === 'en' && skill.labelEn ? skill.labelEn : skill.label;
              return (
                <li
                  key={skill.id}
                  className="px-6 py-4 flex items-center justify-between gap-4 text-sm md:text-base text-[var(--cv-heading)]"
                >
                  <span>{label}</span>
                  <span className="text-xs text-[var(--cv-accent)] tabular-nums">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </motion.div>
    </section>
  );
};

export const SoftwareSection: React.FC<SectionProps> = ({
  content,
  lang,
  sectionIndex = '06',
}) => {
  const t = content.translations[lang];
  if (!content.software.length) return null;

  return (
    <section id="software" className="border-t border-[var(--cv-border)] bg-[var(--cv-bg)] py-16 md:py-20">
      <motion.div
        {...revealProps}
        className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
      >
        <div className="lg:col-span-4">
          <SectionHeading
            kicker={sectionIndex}
            title={
              t.sectionSoftwareTitle ||
              (lang === 'en' ? 'Software & Tools' : 'Software e Ferramentas')
            }
          />
        </div>
        <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {content.software.map((sw) => (
            <div
              key={sw.id}
              className="border border-[var(--cv-border)] bg-[#F7F1E7] px-5 py-5 flex items-center gap-4 transition-colors hover:border-[var(--cv-heading)]"
            >
              <SoftwareLogo name={sw.name} logoUrl={sw.logoUrl} className="w-10 h-10 shrink-0" />
              <div className="min-w-0 flex flex-col">
                <span className="text-sm font-semibold uppercase tracking-[0.14em] text-[var(--cv-heading)] truncate">
                  {sw.name}
                </span>
                {sw.category && (
                  <span className="text-xs text-[var(--cv-text)] mt-1 truncate">
                    {sw.category}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export const CustomSectionsBlock: React.FC<{
  sections: CustomSection[];
  lang: Language;
}> = ({ sections, lang }) => {
  const visible = sections.filter((s) => s.visible);
  if (visible.length === 0) return null;

  return (
    <>
      {visible.map((sec) => {
        const title = lang === 'en' && sec.titleEn ? sec.titleEn : sec.title;
        const subtitle = lang === 'en' && sec.subtitleEn ? sec.subtitleEn : sec.subtitle;
        const body = lang === 'en' && sec.bodyEn ? sec.bodyEn : sec.body;

        return (
          <section
            key={sec.id}
            className="border-t border-[var(--cv-border)] bg-[var(--cv-bg)] py-16 md:py-20"
          >
            <motion.div
              {...revealProps}
              className="max-w-[1200px] mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10"
            >
              <div className="lg:col-span-4">
                <SectionHeading kicker={subtitle || undefined} title={title} />
              </div>
              <div className="lg:col-span-8">
                <p className="text-base text-[var(--cv-text)] leading-[1.75] whitespace-pre-line max-w-[65ch]">
                  {body}
                </p>
              </div>
            </motion.div>
          </section>
        );
      })}
    </>
  );
};
