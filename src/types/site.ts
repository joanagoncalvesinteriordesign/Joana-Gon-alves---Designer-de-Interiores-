export type Language = 'pt' | 'en';

export type ProjectCategory =
  | 'Salas de estar'
  | 'Salas de jantar'
  | 'Cozinhas'
  | 'Quartos'
  | 'Escritório'
  | 'Mobiliário personalizado'
  | 'Visualização 3D'
  | 'Outros projetos';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'Salas de estar',
  'Salas de jantar',
  'Cozinhas',
  'Quartos',
  'Escritório',
  'Mobiliário personalizado',
  'Visualização 3D',
  'Outros projetos',
];

export type MediaItemType =
  | 'render'
  | 'photo'
  | 'plan'
  | 'axonometric'
  | 'moodboard'
  | 'video';

export interface GalleryMediaItem {
  id: string;
  url: string;
  videoUrl?: string;
  mediaType: MediaItemType;
  caption: string;
  captionEn?: string;
}

export interface ProjectSpecs {
  area?: string;
  materials?: string;
  materialsEn?: string;
  lighting?: string;
  lightingEn?: string;
  location?: string;
  software?: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  titleEn?: string;
  division: string;
  divisionEn?: string;
  category: ProjectCategory;
  date?: string;
  description?: string;
  descriptionEn?: string;
  coverImage: string;
  gallery: GalleryMediaItem[];
  specs?: ProjectSpecs;
  featured: boolean;
  published: boolean;
  order: number;
}

export interface ProfileData {
  fullName: string;
  professionalTitle: string;
  professionalTitleEn: string;
  intro: string;
  introEn: string;
  bio: string;
  bioEn: string;
  photoUrl: string;
  cvPhotoUrl?: string;
  cvPdfUrl?: string;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  roleEn?: string;
  period: string;
  periodEn?: string;
  description: string;
  descriptionEn?: string;
  order: number;
}

export interface EducationItem {
  id: string;
  institution: string;
  program: string;
  programEn?: string;
  grade: string;
  gradeEn?: string;
  period?: string;
  description: string;
  descriptionEn?: string;
  order: number;
}

export interface CertificationItem {
  id: string;
  institution: string;
  title: string;
  titleEn?: string;
  period: string;
  qualification: string;
  qualificationEn?: string;
  certificateUrl?: string;
  order: number;
}

export interface SkillItem {
  id: string;
  label: string;
  labelEn?: string;
  order: number;
}

export interface SoftwareItem {
  id: string;
  name: string;
  category?: string;
  logoUrl?: string;
  order: number;
}

export interface CustomSection {
  id: string;
  title: string;
  titleEn?: string;
  subtitle?: string;
  subtitleEn?: string;
  body: string;
  bodyEn?: string;
  visible: boolean;
  order: number;
}

export interface ExtraLink {
  id: string;
  label: string;
  url: string;
  visible: boolean;
}

export interface ContactsData {
  phone: string;
  showPhone: boolean;
  email: string;
  showEmail: boolean;
  location: string;
  showLocation: boolean;
  linkedin: string;
  showLinkedin: boolean;
  instagram: string;
  showInstagram: boolean;
  website: string;
  showWebsite: boolean;
  otherLinks: ExtraLink[];
}

export type SectionKey =
  | 'about'
  | 'experience'
  | 'education'
  | 'certifications'
  | 'skills'
  | 'software'
  | 'roomHighlights'
  | 'portfolio'
  | 'contacts';

export type FontOption = 'Jost' | 'Cormorant Garamond' | 'Plus Jakarta Sans';

export interface AppearanceSettings {
  backgroundColor: string;
  surfaceColor: string;
  accentColor: string;
  textColor: string;
  headingColor: string;
  displayFont: FontOption;
  bodyFont: FontOption;
  sectionOrder: SectionKey[];
  sectionVisibility: Record<SectionKey, boolean>;
}

export interface TranslationStrings {
  pt: Record<string, string>;
  en: Record<string, string>;
}

export interface SeoSettings {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  customDomainNote?: string;
}

export interface SiteContent {
  schemaVersion: number;
  profile: ProfileData;
  experiences: ExperienceItem[];
  education: EducationItem[];
  certifications: CertificationItem[];
  skills: SkillItem[];
  software: SoftwareItem[];
  customSections?: CustomSection[];
  contacts: ContactsData;
  appearance: AppearanceSettings;
  translations: TranslationStrings;
  seo: SeoSettings;
}
