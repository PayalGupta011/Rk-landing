import React from 'react';

export const Crown = ({ className }) => (
  <svg className={className} viewBox="0 0 100 80" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M10 70 L25 25 L45 50 L65 20 L80 70 Z" fill="#ffd600" stroke="#2e086b" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round"/>
    <circle cx="25" cy="18" r="6" fill="#ffd600" stroke="#2e086b" strokeWidth="4"/>
    <circle cx="65" cy="13" r="6" fill="#ffd600" stroke="#2e086b" strokeWidth="4"/>
    <circle cx="10" cy="65" r="5" fill="#ffd600" stroke="#2e086b" strokeWidth="3"/>
    <circle cx="80" cy="65" r="5" fill="#ffd600" stroke="#2e086b" strokeWidth="3"/>
  </svg>
);

export const PaperPlane = ({ className }) => (
  <svg className={className} viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Flight Trail */}
    <path d="M10 110 C 30 90, 40 85, 75 75" stroke="#e91e63" strokeWidth="3" strokeDasharray="6,6" strokeLinecap="round"/>
    {/* Paper Plane body */}
    <path d="M75 75 L110 30 L85 105 L70 85 L50 80 Z" fill="#fbcfe8" stroke="#e91e63" strokeWidth="4" strokeLinejoin="round"/>
    <path d="M75 75 L70 85" stroke="#e91e63" strokeWidth="4"/>
    <path d="M110 30 L70 85" fill="none" stroke="#e91e63" strokeWidth="4" strokeLinejoin="round"/>
  </svg>
);

export const Star = ({ className, color = "#ffd600" }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" fill={color} stroke="#2e086b" strokeWidth="2.5" strokeLinejoin="round"/>
  </svg>
);

export const RedUnderline = ({ className }) => (
  <svg className={className} viewBox="0 0 300 24" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
    <path d="M5 10C80 18, 180 20, 295 10" stroke="#e91e63" strokeWidth="7" strokeLinecap="round"/>
    <path d="M30 14C100 22, 190 22, 270 14" stroke="#e91e63" strokeWidth="3" strokeLinecap="round"/>
  </svg>
);

export const SunSketch = ({ className }) => (
  <svg className={className} viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="30" cy="30" r="12" fill="#ffe082" stroke="#e91e63" strokeWidth="3"/>
    {/* Sun rays */}
    <path d="M30 6 V12 M30 48 V54 M6 30 H12 M48 30 H54 M13 13 L17 17 M43 43 L47 47 M13 47 L17 43 M43 13 L47 17" stroke="#e91e63" strokeWidth="3" strokeLinecap="round"/>
    {/* Tiny face inside sun */}
    <circle cx="26" cy="28" r="1.5" fill="#e91e63"/>
    <circle cx="34" cy="28" r="1.5" fill="#e91e63"/>
    <path d="M28 34 Q30 36 32 34" stroke="#e91e63" strokeWidth="2" strokeLinecap="round" fill="none"/>
  </svg>
);

export const PaperClip = ({ className }) => (
  <svg className={className} viewBox="0 0 24 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 35 C6 35 2 30 2 24 L2 10 C2 5 6 1 11 1 C16 1 20 5 20 10 L20 26 C20 30 17 33 13 33 C9 33 7 30 7 26 L7 10 C7 8 9 6 11 6 C13 6 14 8 14 10 L14 25 C14 26 13 27 12 27 C11 27 11 26 11 25 L11 10" stroke="#e91e63" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
  </svg>
);

export const SmileIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

export const ShieldIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="m9 11 2 2 4-4" />
  </svg>
);

export const GradIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
  </svg>
);

export const SparkleIcon = ({ className }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275Z" />
  </svg>
);

