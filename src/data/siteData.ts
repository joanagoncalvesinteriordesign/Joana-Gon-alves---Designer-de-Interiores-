import contactsJson from '../../content/contacts.json';
import cvJson from '../../content/cv.json';
import profileJson from '../../content/profile.json';
import settingsJson from '../../content/settings.json';
import type {
  AppearanceSettings,
  ContactsData,
  CustomSection,
  FontOption,
  MediaItemType,
  PortfolioProject,
  ProfileData,
  ProjectCategory,
  SectionKey,
  SeoSettings,
  SiteContent,
  TranslationStrings,
} from '../types/site';
import { PROJECT_CATEGORIES } from '../types/site';

export function resolveAssetPath(raw?: string): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('data:')) {
    return trimmed;
  }
  if (trimmed.startsWith('/public/')) {
    return trimmed.slice('/public'.length);
  }
  if (trimmed.startsWith('public/')) {
    return trimmed.slice('public'.length);
  }
  if (trimmed.startsWith('/')) {
    return trimmed;
  }
  return `/${trimmed}`;
}

function sortByOrder<T extends { order?: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

const DEFAULT_SECTION_ORDER: SectionKey[] = [
  'about',
  'experience',
  'education',
  'certifications',
  'skills',
  'software',
  'roomHighlights',
  'portfolio',
  'contacts',
];

const VALID_FONTS = new Set<FontOption>(['Jost', 'Cormorant Garamond', 'Plus Jakarta Sans']);
const VALID_CATEGORIES = new Set<ProjectCategory>(PROJECT_CATEGORIES);
const VALID_MEDIA_TYPES = new Set<MediaItemType>([
  'render',
  'photo',
  'plan',
  'axonometric',
  'moodboard',
  'video',
]);

const rawProfile = profileJson as Partial<ProfileData>;
const rawCv = cvJson as {
  experiences?: Partial<SiteContent['experiences'][number]>[];
  education?: Partial<SiteContent['education'][number]>[];
  certifications?: Partial<SiteContent['certifications'][number]>[];
  skills?: Partial<SiteContent['skills'][number]>[];
  software?: Partial<SiteContent['software'][number]>[];
  customSections?: Partial<CustomSection>[];
};
const rawContacts = contactsJson as Partial<ContactsData>;
const rawSettings = settingsJson as {
  appearance?: Partial<AppearanceSettings>;
  translations?: Partial<TranslationStrings>;
  seo?: Partial<SeoSettings>;
};

export const DEFAULT_LOGO_URL =
  resolveAssetPath(rawProfile.photoUrl) || '/assets/optimized/joana-logo-mark.png';
export const DEFAULT_CV_PORTRAIT_URL =
  resolveAssetPath(rawProfile.cvPhotoUrl) || '/assets/optimized/joana-avatar.webp';
export const ORIGINAL_CV_PDF_URL =
  resolveAssetPath(rawProfile.cvPdfUrl) ||
  '/assets/aistudio/CURRICULO__JOANA_GONC_ALVES__2_2451eb76.pdf';

const rawSectionOrder = Array.isArray(rawSettings.appearance?.sectionOrder)
  ? (rawSettings.appearance.sectionOrder.filter((k): k is SectionKey =>
      DEFAULT_SECTION_ORDER.includes(k as SectionKey)
    ) as SectionKey[])
  : DEFAULT_SECTION_ORDER;

const finalSectionOrder =
  rawSectionOrder.length > 0 ? rawSectionOrder : DEFAULT_SECTION_ORDER;

export const SITE_CONTENT: SiteContent = {
  schemaVersion: 6,
  profile: {
    fullName: rawProfile.fullName || 'JOANA GONÇALVES',
    professionalTitle: rawProfile.professionalTitle || 'Designer de Interiores',
    professionalTitleEn: rawProfile.professionalTitleEn || 'Interior Designer',
    intro: rawProfile.intro || '',
    introEn: rawProfile.introEn || '',
    bio: rawProfile.bio || '',
    bioEn: rawProfile.bioEn || '',
    photoUrl: DEFAULT_LOGO_URL,
    cvPhotoUrl: DEFAULT_CV_PORTRAIT_URL,
    cvPdfUrl: ORIGINAL_CV_PDF_URL,
  },
  experiences: sortByOrder(rawCv.experiences || []).map((item, idx) => ({
    id: item.id || `exp-${idx}`,
    company: item.company || '',
    role: item.role || '',
    roleEn: item.roleEn || '',
    period: item.period || '',
    periodEn: item.periodEn || '',
    description: item.description || '',
    descriptionEn: item.descriptionEn || '',
    order: item.order ?? idx,
  })),
  education: sortByOrder(rawCv.education || []).map((item, idx) => ({
    id: item.id || `edu-${idx}`,
    institution: item.institution || '',
    program: item.program || '',
    programEn: item.programEn || '',
    grade: item.grade || '',
    gradeEn: item.gradeEn || '',
    period: item.period || '',
    description: item.description || '',
    descriptionEn: item.descriptionEn || '',
    order: item.order ?? idx,
  })),
  certifications: sortByOrder(rawCv.certifications || []).map((item, idx) => ({
    id: item.id || `cert-${idx}`,
    institution: item.institution || '',
    title: item.title || '',
    titleEn: item.titleEn || '',
    period: item.period || '',
    qualification: item.qualification || '',
    qualificationEn: item.qualificationEn || '',
    certificateUrl: resolveAssetPath(item.certificateUrl),
    order: item.order ?? idx,
  })),
  skills: sortByOrder(rawCv.skills || []).map((item, idx) => ({
    id: item.id || `skill-${idx}`,
    label: item.label || '',
    labelEn: item.labelEn || '',
    order: item.order ?? idx,
  })),
  software: sortByOrder(rawCv.software || []).map((item, idx) => ({
    id: item.id || `sw-${idx}`,
    name: item.name || '',
    category: item.category || '',
    logoUrl: resolveAssetPath(item.logoUrl),
    order: item.order ?? idx,
  })),
  customSections: sortByOrder(rawCv.customSections || []).map((item, idx) => ({
    id: item.id || `custom-${idx}`,
    title: item.title || '',
    titleEn: item.titleEn || '',
    subtitle: item.subtitle || '',
    subtitleEn: item.subtitleEn || '',
    body: item.body || '',
    bodyEn: item.bodyEn || '',
    visible: item.visible !== false,
    order: item.order ?? idx,
  })),
  contacts: {
    phone: rawContacts.phone || '',
    showPhone: rawContacts.showPhone !== false,
    email: rawContacts.email || '',
    showEmail: rawContacts.showEmail !== false,
    location: rawContacts.location || '',
    showLocation: rawContacts.showLocation !== false,
    linkedin: rawContacts.linkedin || '',
    showLinkedin: Boolean(rawContacts.showLinkedin),
    instagram: rawContacts.instagram || '',
    showInstagram: Boolean(rawContacts.showInstagram),
    website: rawContacts.website || '',
    showWebsite: Boolean(rawContacts.showWebsite),
    otherLinks: (rawContacts.otherLinks || []).map((link, idx) => ({
      id: link.id || `link-${idx}`,
      label: link.label || '',
      url: link.url || '',
      visible: link.visible !== false,
    })),
  },
  appearance: {
    backgroundColor: rawSettings.appearance?.backgroundColor || '#EFE6D8',
    surfaceColor: rawSettings.appearance?.surfaceColor || '#E7DDD0',
    accentColor: rawSettings.appearance?.accentColor || '#736C61',
    textColor: rawSettings.appearance?.textColor || '#4A4742',
    headingColor: rawSettings.appearance?.headingColor || '#262421',
    displayFont: VALID_FONTS.has(rawSettings.appearance?.displayFont as FontOption)
      ? (rawSettings.appearance?.displayFont as FontOption)
      : 'Jost',
    bodyFont: VALID_FONTS.has(rawSettings.appearance?.bodyFont as FontOption)
      ? (rawSettings.appearance?.bodyFont as FontOption)
      : 'Jost',
    sectionOrder: finalSectionOrder,
    sectionVisibility: {
      about: rawSettings.appearance?.sectionVisibility?.about !== false,
      experience: rawSettings.appearance?.sectionVisibility?.experience !== false,
      education: rawSettings.appearance?.sectionVisibility?.education !== false,
      certifications: rawSettings.appearance?.sectionVisibility?.certifications !== false,
      skills: rawSettings.appearance?.sectionVisibility?.skills !== false,
      software: rawSettings.appearance?.sectionVisibility?.software !== false,
      roomHighlights: rawSettings.appearance?.sectionVisibility?.roomHighlights !== false,
      portfolio: rawSettings.appearance?.sectionVisibility?.portfolio !== false,
      contacts: rawSettings.appearance?.sectionVisibility?.contacts !== false,
    },
  },
  translations: {
    pt: rawSettings.translations?.pt || {},
    en: rawSettings.translations?.en || {},
  },
  seo: {
    title: rawSettings.seo?.title || 'Joana Gonçalves — Designer de Interiores',
    description: rawSettings.seo?.description || '',
    ogTitle: rawSettings.seo?.ogTitle || 'Joana Gonçalves — Designer de Interiores',
    ogDescription: rawSettings.seo?.ogDescription || '',
    ogImage: resolveAssetPath(rawSettings.seo?.ogImage) || '/assets/optimized/IMG_1812_04f6924c.webp',
    customDomainNote: rawSettings.seo?.customDomainNote || '',
  },
};

const projectModules = import.meta.glob('../../content/projects/*.json', {
  eager: true,
}) as Record<string, { default?: Partial<PortfolioProject> } | Partial<PortfolioProject>>;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = sortByOrder(
  Object.entries(projectModules).map(([filePath, mod], idx) => {
    const raw =
      (mod && typeof mod === 'object' && 'default' in mod && mod.default
        ? mod.default
        : mod) as Partial<PortfolioProject>;
    const fileSlug =
      filePath.split('/').pop()?.replace(/\.json$/i, '') || `proj-${idx}`;

    const category = VALID_CATEGORIES.has(raw.category as ProjectCategory)
      ? (raw.category as ProjectCategory)
      : 'Outros projetos';

    const gallery = (raw.gallery || [])
      .map((item, gIdx) => {
        const mediaType = VALID_MEDIA_TYPES.has(item.mediaType as MediaItemType)
          ? (item.mediaType as MediaItemType)
          : 'render';
        const resolvedUrl =
          mediaType === 'video' && item.videoUrl
            ? resolveAssetPath(item.videoUrl)
            : resolveAssetPath(item.url || item.videoUrl);
        return {
          id: item.id || `${fileSlug}-gal-${gIdx}`,
          url: resolvedUrl,
          videoUrl: resolveAssetPath(item.videoUrl),
          mediaType,
          caption: item.caption || '',
          captionEn: item.captionEn || '',
        };
      })
      .filter((g) => Boolean(g.url));

    return {
      id: raw.id || fileSlug,
      title: raw.title || 'Projeto sem título',
      titleEn: raw.titleEn || '',
      division: raw.division || 'Projeto',
      divisionEn: raw.divisionEn || '',
      category,
      date: raw.date || '',
      description: raw.description || '',
      descriptionEn: raw.descriptionEn || '',
      coverImage:
        resolveAssetPath(raw.coverImage) ||
        gallery[0]?.url ||
        '/assets/optimized/IMG_1812_04f6924c.webp',
      gallery,
      specs: {
        area: raw.specs?.area || '',
        materials: raw.specs?.materials || '',
        materialsEn: raw.specs?.materialsEn || '',
        lighting: raw.specs?.lighting || '',
        lightingEn: raw.specs?.lightingEn || '',
        location: raw.specs?.location || '',
        software: raw.specs?.software || '',
      },
      featured: raw.featured !== false,
      published: raw.published !== false,
      order: raw.order ?? idx,
    };
  })
);
