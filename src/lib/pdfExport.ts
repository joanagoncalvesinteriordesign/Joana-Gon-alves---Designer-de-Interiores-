import { jsPDF } from 'jspdf';
import { DEFAULT_CV_PORTRAIT_URL } from '../data/defaultSiteData';
import { Language, PortfolioProject, SiteContent } from '../types/site';

async function loadCircularPortraitDataUrl(url: string): Promise<string | null> {
  if (!url) return null;
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Image load failed'));
      image.src = url;
    });

    const size = 480;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size / 2, 0, Math.PI * 2);
    ctx.closePath();
    ctx.clip();

    const minDim = Math.min(img.width, img.height);
    const sx = (img.width - minDim) / 2;
    const sy = (img.height - minDim) / 2;
    ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);

    return canvas.toDataURL('image/png');
  } catch {
    return null;
  }
}

function splitNameLines(fullName: string): string[] {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) return [fullName.toUpperCase()];
  return [parts[0].toUpperCase(), parts.slice(1).join(' ').toUpperCase()];
}

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return [166, 166, 166];
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) return [166, 166, 166];
  return [r, g, b];
}

/**
 * Generates an Editorial A4 Portrait PDF reproducing the original CV visual identity
 * directly from live published Firestore content.
 */
export async function generateEditorialCvPdf(
  content: SiteContent,
  projects: PortfolioProject[],
  lang: Language
): Promise<void> {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = 210;
  const pageHeight = 297;
  const accentRgb = hexToRgb(content.appearance.accentColor || '#A6A6A6');
  const darkRgb: [number, number, number] = [62, 62, 62];
  const bodyRgb: [number, number, number] = [85, 85, 85];

  // Top horizontal grey bar inspired by original CV
  doc.setFillColor(...accentRgb);
  doc.rect(0, 22, 56, 36, 'F');

  // Circular profile portrait preserved from the original CV
  const cvPortraitSrc = content.profile.cvPhotoUrl || DEFAULT_CV_PORTRAIT_URL;
  const portraitDataUrl = await loadCircularPortraitDataUrl(cvPortraitSrc);
  if (portraitDataUrl) {
    doc.addImage(portraitDataUrl, 'PNG', 27, 19, 43, 43);
  }

  // Name & Title
  const nameLines = splitNameLines(content.profile.fullName);
  doc.setTextColor(...darkRgb);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(26);
  let nameY = 31;
  nameLines.forEach((line) => {
    doc.text(line, 83, nameY, { charSpace: 1.4 });
    nameY += 11;
  });

  const titleText =
    lang === 'en' ? content.profile.professionalTitleEn : content.profile.professionalTitle;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(...accentRgb);
  doc.text(titleText.toUpperCase(), 83, nameY + 1, { charSpace: 1.8 });

  // Two-column layout matching the original CV
  const leftX = 18;
  const leftW = 73;
  const rightX = 104;
  const rightW = 88;
  let leftY = 82;
  let rightY = 82;

  const drawSectionHeading = (title: string, x: number, y: number): number => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(...accentRgb);
    doc.text(title.toUpperCase(), x, y, { charSpace: 1.5 });
    return y + 7;
  };

  // Left Column: PERFIL PESSOAL
  leftY = drawSectionHeading(
    lang === 'en' ? 'Personal Profile' : 'Perfil Pessoal',
    leftX,
    leftY
  );
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...bodyRgb);
  const bioLines = doc.splitTextToSize(
    lang === 'en' ? content.profile.bioEn : content.profile.bio,
    leftW
  );
  doc.text(bioLines, leftX, leftY, { lineHeightFactor: 1.45 });
  leftY += bioLines.length * 4.5 + 8;

  // Left Column: INFORMAÇÕES DE CONTACTO
  const contactEntries: string[] = [];
  if (content.contacts.showPhone && content.contacts.phone) {
    contactEntries.push(`Tlm: ${content.contacts.phone}`);
  }
  if (content.contacts.showEmail && content.contacts.email) {
    contactEntries.push(`Email: ${content.contacts.email}`);
  }
  if (content.contacts.showLocation && content.contacts.location) {
    contactEntries.push(
      `${lang === 'en' ? 'Location' : 'Morada'}: ${content.contacts.location}`
    );
  }
  if (content.contacts.showLinkedin && content.contacts.linkedin) {
    contactEntries.push(`LinkedIn: ${content.contacts.linkedin}`);
  }
  if (content.contacts.showInstagram && content.contacts.instagram) {
    contactEntries.push(`Instagram: ${content.contacts.instagram}`);
  }
  if (content.contacts.showWebsite && content.contacts.website) {
    contactEntries.push(`Web: ${content.contacts.website}`);
  }

  if (contactEntries.length > 0 && content.appearance.sectionVisibility.contacts !== false) {
    leftY = drawSectionHeading(
      lang === 'en' ? 'Contact Information' : 'Informações de Contacto',
      leftX,
      leftY
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...bodyRgb);
    contactEntries.forEach((line) => {
      const wrapped = doc.splitTextToSize(line, leftW);
      doc.text(wrapped, leftX, leftY);
      leftY += wrapped.length * 4.5 + 1.2;
    });
    leftY += 7;
  }

  // Left Column: COMPETÊNCIAS RELEVANTES
  if (content.skills.length > 0 && content.appearance.sectionVisibility.skills !== false) {
    leftY = drawSectionHeading(
      lang === 'en' ? 'Key Competencies' : 'Competências Relevantes',
      leftX,
      leftY
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...bodyRgb);
    content.skills.forEach((skill) => {
      const label = lang === 'en' && skill.labelEn ? skill.labelEn : skill.label;
      doc.text(`- ${label}`, leftX, leftY);
      leftY += 4.8;
    });
    leftY += 7;
  }

  // Left Column: FORMAÇÃO ACADÉMICA & COMPLEMENTAR
  if (content.education.length > 0 && content.appearance.sectionVisibility.education !== false) {
    leftY = drawSectionHeading(
      lang === 'en' ? 'Academic Education' : 'Formação Académica',
      leftX,
      leftY
    );
    content.education.forEach((edu) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...darkRgb);
      const instLines = doc.splitTextToSize(edu.institution, leftW);
      doc.text(instLines, leftX, leftY);
      leftY += instLines.length * 4.4;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(...bodyRgb);
      const prog = lang === 'en' && edu.programEn ? edu.programEn : edu.program;
      doc.text(prog.toUpperCase(), leftX, leftY);
      leftY += 4.8;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      const desc = lang === 'en' && edu.descriptionEn ? edu.descriptionEn : edu.description;
      const descLines = doc.splitTextToSize(desc, leftW);
      doc.text(descLines, leftX, leftY, { lineHeightFactor: 1.4 });
      leftY += descLines.length * 4.2 + 5;
    });
  }

  if (
    content.certifications.length > 0 &&
    content.appearance.sectionVisibility.certifications !== false
  ) {
    leftY = drawSectionHeading(
      lang === 'en' ? 'Additional Training' : 'Formação Complementar',
      leftX,
      leftY
    );
    const groupedInst = Array.from(new Set(content.certifications.map((c) => c.institution)));
    groupedInst.forEach((inst) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(...darkRgb);
      doc.text(inst, leftX, leftY);
      leftY += 4.5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(...bodyRgb);
      content.certifications
        .filter((c) => c.institution === inst)
        .forEach((cert) => {
          const title = lang === 'en' && cert.titleEn ? cert.titleEn : cert.title;
          const qual =
            lang === 'en' && cert.qualificationEn ? cert.qualificationEn : cert.qualification;
          const line = `${title} (${cert.period}) — ${qual}`;
          const lines = doc.splitTextToSize(line, leftW);
          doc.text(lines, leftX, leftY, { lineHeightFactor: 1.35 });
          leftY += lines.length * 4.2 + 1.5;
        });
      leftY += 4;
    });
  }

  // Right Column: PERCURSO PROFISSIONAL
  if (content.experiences.length > 0 && content.appearance.sectionVisibility.experience !== false) {
    rightY = drawSectionHeading(
      lang === 'en' ? 'Professional Experience' : 'Percurso Profissional',
      rightX,
      rightY
    );

    content.experiences.forEach((exp) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(...darkRgb);
      doc.text(exp.company, rightX, rightY);
      rightY += 4.8;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(...bodyRgb);
      const role = lang === 'en' && exp.roleEn ? exp.roleEn : exp.role;
      const period = lang === 'en' && exp.periodEn ? exp.periodEn : exp.period;
      doc.text(role.toUpperCase(), rightX, rightY);
      rightY += 4.2;
      doc.text(period.toUpperCase(), rightX, rightY);
      rightY += 5.2;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      const desc = lang === 'en' && exp.descriptionEn ? exp.descriptionEn : exp.description;
      const descLines = doc.splitTextToSize(desc, rightW);
      doc.text(descLines, rightX, rightY, { lineHeightFactor: 1.45 });
      rightY += descLines.length * 4.5 + 8;
    });
  }

  // Right Column: SOFTWARE E FERRAMENTAS
  if (content.software.length > 0 && content.appearance.sectionVisibility.software !== false) {
    rightY += 2;
    rightY = drawSectionHeading(
      lang === 'en' ? 'Software & References' : 'Software e Referências',
      rightX,
      rightY
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(...bodyRgb);
    content.software.forEach((sw) => {
      doc.text(sw.name.toUpperCase(), rightX, rightY, { charSpace: 0.6 });
      rightY += 5;
    });
    rightY += 6;
  }

  // Optional Portfolio summary on right column if space permits
  const publishedProjects = projects.filter((p) => p.published);
  if (publishedProjects.length > 0 && rightY < 245) {
    rightY += 2;
    rightY = drawSectionHeading(
      lang === 'en' ? 'Selected Interior Works' : 'Projetos Selecionados',
      rightX,
      rightY
    );
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...bodyRgb);
    publishedProjects.slice(0, 5).forEach((proj) => {
      if (rightY < 268) {
        const div = lang === 'en' && proj.divisionEn ? proj.divisionEn : proj.division;
        const title = lang === 'en' && proj.titleEn ? proj.titleEn : proj.title;
        const line = doc.splitTextToSize(`${div} — ${title}`, rightW);
        doc.text(line, rightX, rightY);
        rightY += line.length * 4.1 + 1.5;
      }
    });
  }

  // Bottom grey horizontal band matching original CV
  doc.setFillColor(...accentRgb);
  doc.rect(0, pageHeight - 16, pageWidth, 16, 'F');

  const safeFile =
    lang === 'en' ? 'CV_Joana_Goncalves_Interior_Designer.pdf' : 'CV_Joana_Goncalves_Designer_Interiores.pdf';
  doc.save(safeFile);
}

/**
 * Generates a Single-Column ATS-Friendly A4 PDF with clean selectable text
 * directly from live published Firestore content.
 */
export function generateAtsCvPdf(
  content: SiteContent,
  projects: PortfolioProject[],
  lang: Language
): void {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const margin = 18;
  const maxWidth = 210 - margin * 2;
  let y = 20;

  const ensurePageSpace = (needed: number) => {
    if (y + needed > 278) {
      doc.addPage();
      y = 20;
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(25, 25, 25);
  doc.text(content.profile.fullName.toUpperCase(), margin, y);
  y += 6.5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(70, 70, 70);
  doc.text(
    lang === 'en' ? content.profile.professionalTitleEn : content.profile.professionalTitle,
    margin,
    y
  );
  y += 6;

  // Contact line (ATS single-line / wrapped clean text)
  const contactParts: string[] = [];
  if (content.contacts.showPhone && content.contacts.phone) contactParts.push(content.contacts.phone);
  if (content.contacts.showEmail && content.contacts.email) contactParts.push(content.contacts.email);
  if (content.contacts.showLocation && content.contacts.location) {
    contactParts.push(content.contacts.location);
  }
  if (content.contacts.showLinkedin && content.contacts.linkedin) {
    contactParts.push(content.contacts.linkedin);
  }
  if (content.contacts.showWebsite && content.contacts.website) {
    contactParts.push(content.contacts.website);
  }
  if (contactParts.length > 0 && content.appearance.sectionVisibility.contacts !== false) {
    doc.setFontSize(9.5);
    const contactLine = doc.splitTextToSize(contactParts.join(' | '), maxWidth);
    doc.text(contactLine, margin, y);
    y += contactLine.length * 4.5 + 3;
  }

  const drawRule = () => {
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.3);
    doc.line(margin, y, 210 - margin, y);
    y += 6;
  };

  const drawSectionTitle = (title: string) => {
    ensurePageSpace(16);
    y += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 30, 30);
    doc.text(title.toUpperCase(), margin, y);
    y += 2.5;
    drawRule();
  };

  // Summary
  drawSectionTitle(lang === 'en' ? 'Professional Summary' : 'Perfil Profissional');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(45, 45, 45);
  const bio = lang === 'en' ? content.profile.bioEn : content.profile.bio;
  const bioLines = doc.splitTextToSize(bio, maxWidth);
  doc.text(bioLines, margin, y, { lineHeightFactor: 1.4 });
  y += bioLines.length * 4.8 + 4;

  // Experience
  if (content.experiences.length > 0 && content.appearance.sectionVisibility.experience !== false) {
    drawSectionTitle(lang === 'en' ? 'Work Experience' : 'Experiência Profissional');
    content.experiences.forEach((exp) => {
      ensurePageSpace(24);
      const role = lang === 'en' && exp.roleEn ? exp.roleEn : exp.role;
      const period = lang === 'en' && exp.periodEn ? exp.periodEn : exp.period;
      const desc = lang === 'en' && exp.descriptionEn ? exp.descriptionEn : exp.description;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.5);
      doc.setTextColor(25, 25, 25);
      doc.text(`${exp.company} — ${role}`, margin, y);
      y += 4.8;

      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(90, 90, 90);
      doc.text(period, margin, y);
      y += 5;

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(45, 45, 45);
      const descLines = doc.splitTextToSize(desc, maxWidth);
      doc.text(descLines, margin, y, { lineHeightFactor: 1.4 });
      y += descLines.length * 4.8 + 5;
    });
  }

  // Education & Training
  if (
    (content.education.length > 0 || content.certifications.length > 0) &&
    (content.appearance.sectionVisibility.education !== false ||
      content.appearance.sectionVisibility.certifications !== false)
  ) {
    drawSectionTitle(lang === 'en' ? 'Education & Training' : 'Formação Académica e Complementar');
    content.education.forEach((edu) => {
      ensurePageSpace(18);
      const prog = lang === 'en' && edu.programEn ? edu.programEn : edu.program;
      const grade = lang === 'en' && edu.gradeEn ? edu.gradeEn : edu.grade;
      const desc = lang === 'en' && edu.descriptionEn ? edu.descriptionEn : edu.description;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10.2);
      doc.setTextColor(25, 25, 25);
      doc.text(`${edu.institution} (${prog})`, margin, y);
      y += 4.8;
      if (grade) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.text(grade, margin, y);
        y += 4.5;
      }
      const descLines = doc.splitTextToSize(desc, maxWidth);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.text(descLines, margin, y, { lineHeightFactor: 1.4 });
      y += descLines.length * 4.6 + 4;
    });

    content.certifications.forEach((cert) => {
      ensurePageSpace(12);
      const title = lang === 'en' && cert.titleEn ? cert.titleEn : cert.title;
      const qual =
        lang === 'en' && cert.qualificationEn ? cert.qualificationEn : cert.qualification;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(40, 40, 40);
      doc.text(`• ${cert.institution}: ${title} (${cert.period}) — ${qual}`, margin, y);
      y += 5.2;
    });
    y += 3;
  }

  // Skills
  if (content.skills.length > 0 && content.appearance.sectionVisibility.skills !== false) {
    drawSectionTitle(lang === 'en' ? 'Core Competencies' : 'Competências Relevantes');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(45, 45, 45);
    const skillText = content.skills
      .map((s) => (lang === 'en' && s.labelEn ? s.labelEn : s.label))
      .join(' • ');
    const skillLines = doc.splitTextToSize(skillText, maxWidth);
    doc.text(skillLines, margin, y, { lineHeightFactor: 1.45 });
    y += skillLines.length * 4.8 + 4;
  }

  // Software
  if (content.software.length > 0 && content.appearance.sectionVisibility.software !== false) {
    drawSectionTitle(lang === 'en' ? 'Technical Software' : 'Software e Ferramentas');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);
    doc.setTextColor(45, 45, 45);
    const swText = content.software.map((sw) => sw.name).join(' • ');
    const swLines = doc.splitTextToSize(swText, maxWidth);
    doc.text(swLines, margin, y);
    y += swLines.length * 4.8 + 4;
  }

  // Portfolio index
  const publishedProjects = projects.filter((p) => p.published);
  if (publishedProjects.length > 0) {
    drawSectionTitle(lang === 'en' ? 'Portfolio Highlights' : 'Projetos de Portfólio');
    publishedProjects.forEach((p) => {
      ensurePageSpace(10);
      const div = lang === 'en' && p.divisionEn ? p.divisionEn : p.division;
      const title = lang === 'en' && p.titleEn ? p.titleEn : p.title;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9.8);
      doc.text(`• ${div} — ${title}${p.date ? ` (${p.date})` : ''}`, margin, y);
      y += 5;
    });
  }

  const safeFile =
    lang === 'en' ? 'CV_ATS_Joana_Goncalves.pdf' : 'CV_ATS_Joana_Goncalves_PT.pdf';
  doc.save(safeFile);
}
