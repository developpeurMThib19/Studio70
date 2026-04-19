import React from "react";

/* 🛋️ CANAPÉ */
export const SofaIcon = () => (
  <svg
    width="50"
    height="50"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* dossier */}
    <rect x="4" y="7" width="16" height="6" rx="2" />

    {/* assise */}
    <rect x="3" y="11" width="18" height="5" rx="2" />

    {/* pieds */}
    <line x1="5" y1="16" x2="5" y2="19" />
    <line x1="19" y1="16" x2="19" y2="19" />
  </svg>
);

/* 🍽️ TABLE */
export const TableIcon = () => (
  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="8" width="16" height="2"/>
    <line x1="6" y1="10" x2="6" y2="20"/>
    <line x1="18" y1="10" x2="18" y2="20"/>
  </svg>
);

/* 🪑 CHAISE */
export const ChairIcon = () => (
  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="6" y="4" width="12" height="6"/>
    <rect x="6" y="10" width="12" height="4"/>
    <line x1="8" y1="14" x2="8" y2="20"/>
    <line x1="16" y1="14" x2="16" y2="20"/>
  </svg>
);

/* 🛋️ FAUTEUIL */
export const ArmchairIcon = () => (
  <svg
    width="50"
    height="50"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* dossier */}
    <rect x="7" y="5" width="10" height="6" rx="2" />

    {/* assise */}
    <rect x="6" y="10" width="12" height="5" rx="2" />

    {/* accoudoirs */}
    <path d="M6 10c-1 0-2-1-2-2V7c0-1 1-2 2-2h1v5" />
    <path d="M18 10c1 0 2-1 2-2V7c0-1-1-2-2-2h-1v5" />

    {/* pieds */}
    <line x1="8" y1="15" x2="8" y2="19" />
    <line x1="16" y1="15" x2="16" y2="19" />
  </svg>
);

/* 🛏️ LIT */
export const BedIcon = () => (
  <svg
    width="50"
    height="50"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* tête de lit */}
    <rect x="4" y="5" width="16" height="7" rx="2" />

    {/* oreillers */}
    <rect x="6" y="7" width="4" height="3" rx="1" />
    <rect x="14" y="7" width="4" height="3" rx="1" />

    {/* base du lit */}
    <rect x="3" y="11" width="18" height="5" rx="2" />

    {/* pieds */}
    <line x1="5" y1="16" x2="5" y2="19" />
    <line x1="19" y1="16" x2="19" y2="19" />
  </svg>
);

/* 🧱 BUFFET */
export const BuffetIcon = () => (
  <svg
    width="50"
    height="50"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* objets déco */}
    <circle cx="7" cy="7" r="1" />
    <circle cx="10" cy="7" r="1" />
    <circle cx="13" cy="7" r="1" />
    <circle cx="16" cy="7" r="1" />

    {/* plateau du meuble */}
    <rect x="4" y="9" width="16" height="2" rx="1" />

    {/* corps du buffet */}
    <rect x="4" y="11" width="16" height="6" rx="2" />

    {/* séparation portes */}
    <line x1="12" y1="11" x2="12" y2="17" />

    {/* pieds */}
    <line x1="6" y1="17" x2="6" y2="20" />
    <line x1="18" y1="17" x2="18" y2="20" />
  </svg>
);

/* 💻 BUREAU */
export const DeskIcon = () => (
  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="8" width="18" height="2"/>
    <line x1="6" y1="10" x2="6" y2="20"/>
    <line x1="18" y1="10" x2="18" y2="20"/>
  </svg>
);

/* 💡 LUMINAIRE */
export const LampIcon = () => (
  <svg
    width="50"
    height="50"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* plafonnier */}
    <line x1="4" y1="4" x2="20" y2="4" />

    {/* suspension gauche */}
    <line x1="8" y1="4" x2="8" y2="9" />
    <circle cx="8" cy="10.5" r="1" />
    <line x1="8" y1="11.5" x2="8" y2="13" />
    <path d="M6 13h4l-1 3H7z" />

    {/* suspension droite */}
    <line x1="16" y1="4" x2="16" y2="9" />
    <circle cx="16" cy="10.5" r="1" />
    <line x1="16" y1="11.5" x2="16" y2="13" />
    <path d="M14 13h4l-1 3h-2z" />
  </svg>
);

/* 🎨 DÉCORATION */
export const DecoIcon = () => (
  <svg
    width="50"
    height="50"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* cadre */}
    <rect x="3" y="4" width="10" height="8" rx="1.5" />
    <circle cx="6" cy="7" r="1" />
    <path d="M4 10l2-2 3 3 2-2" />

    {/* petit meuble */}
    <rect x="4" y="13" width="6" height="2" rx="1" />
    <line x1="5" y1="15" x2="5" y2="18" />
    <line x1="9" y1="15" x2="9" y2="18" />

    {/* plante */}
    <path d="M16 18v-3" />
    <path d="M14 15h4l-1 3h-2z" />
    <path d="M16 12c2 1 2 3 0 3" />
    <path d="M16 12c-2 1-2 3 0 3" />
  </svg>
);

/* 📺 MEUBLE TV */
export const TvStandIcon = () => (
  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="3" y="6" width="18" height="10"/>
    <line x1="8" y1="20" x2="16" y2="20"/>
  </svg>
);

/* 🗄️ COMMODE */
export const DresserIcon = () => (
  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="5" y="4" width="14" height="16"/>
    <line x1="5" y1="10" x2="19" y2="10"/>
    <line x1="5" y1="16" x2="19" y2="16"/>
  </svg>
);

/* 📚 ÉTAGÈRE */
export const ShelfIcon = () => (
  <svg width="50" height="50" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="4" y="4" width="16" height="4"/>
    <rect x="4" y="10" width="16" height="4"/>
    <rect x="4" y="16" width="16" height="4"/>
  </svg>
);


export const InstagramIcon = () => (
  <svg
    width="30"
    height="30"
    viewBox="0 0 24 24"
    fill="url(#gradient)"
  >
    <defs>
      <linearGradient id="gradient" x1="0%" y1="100%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#f58529"/>
        <stop offset="50%" stopColor="#dd2a7b"/>
        <stop offset="100%" stopColor="#515bd4"/>
      </linearGradient>
    </defs>

    <rect x="2" y="2" width="20" height="20" rx="5" fill="url(#gradient)" />
    <circle cx="12" cy="12" r="5" stroke="white" strokeWidth="2" fill="none"/>
    <circle cx="17" cy="7" r="1.5" fill="white"/>
  </svg>
);