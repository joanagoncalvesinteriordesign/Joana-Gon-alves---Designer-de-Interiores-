import React from 'react';

interface SoftwareLogoProps {
  name: string;
  logoUrl?: string;
  className?: string;
}

const UPLOADED_SOFTWARE_LOGOS = {
  sketchup:
    '/assets/aistudio/apps.51173.13830779955384706.dc861bdd-7dbe-4882-ad7e-1eed88b5fe32_e5c71d25.png',
  max3ds: '/assets/aistudio/images_eff3cac1.png',
  autocad: '/assets/aistudio/autocad-icon_b2e0edfd.webp',
};

/**
 * Renders an optional custom uploaded logoUrl, the authentic brand logo images
 * for SketchUp, 3ds Max, and AutoCAD, or crisp vector marks for Photoshop, Office, and other software.
 */
export const SoftwareLogo: React.FC<SoftwareLogoProps> = ({
  name,
  logoUrl,
  className = 'w-10 h-10',
}) => {
  if (logoUrl) {
    return (
      <img
        src={logoUrl}
        alt={name}
        loading="lazy"
        decoding="async"
        className={`${className} object-contain`}
      />
    );
  }

  const norm = name.trim().toLowerCase();

  if (norm.includes('sketchup')) {
    return (
      <img
        src={UPLOADED_SOFTWARE_LOGOS.sketchup}
        alt="SketchUp"
        loading="lazy"
        decoding="async"
        className={`${className} object-contain mix-blend-multiply`}
      />
    );
  }

  if (norm.includes('3ds') || norm.includes('3d max') || norm.includes('max')) {
    return (
      <img
        src={UPLOADED_SOFTWARE_LOGOS.max3ds}
        alt="3ds Max"
        loading="lazy"
        decoding="async"
        className={`${className} object-contain mix-blend-multiply`}
      />
    );
  }

  if (norm.includes('autocad') || norm.includes('cad')) {
    return (
      <img
        src={UPLOADED_SOFTWARE_LOGOS.autocad}
        alt="AutoCAD"
        loading="lazy"
        decoding="async"
        className={`${className} object-contain`}
      />
    );
  }

  if (norm.includes('photoshop') || norm === 'ps') {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="4" fill="#001E36" />
        <rect
          x="2.5"
          y="2.5"
          width="35"
          height="35"
          rx="2.5"
          stroke="#31A8FF"
          strokeWidth="1.2"
          strokeOpacity="0.45"
        />
        <text
          x="20"
          y="25.5"
          textAnchor="middle"
          fill="#31A8FF"
          fontFamily="Jost, sans-serif"
          fontWeight="700"
          fontSize="16"
          letterSpacing="-0.5"
        >
          Ps
        </text>
      </svg>
    );
  }

  if (norm.includes('office') || norm.includes('microsoft')) {
    return (
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="4" fill="#EFE6D8" stroke="#262421" strokeOpacity="0.14" />
        <path
          d="M11 13.8L22.8 9L29.5 11.2V28.8L22.8 31L11 26.8L22.8 28.1V13.3L14.5 15.8V24.8L11 26.8V13.8Z"
          fill="#D83B01"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="40" height="40" rx="4" fill="#EFE6D8" stroke="#262421" strokeOpacity="0.18" />
      <path
        d="M20 10L29 15V25L20 30L11 25V15L20 10Z"
        stroke="#262421"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M20 20L29 15M20 20L11 15M20 20V30" stroke="#A88230" strokeWidth="1.6" />
    </svg>
  );
};
