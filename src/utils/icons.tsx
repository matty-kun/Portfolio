import type { ReactNode } from 'react';

// ---------------------------------------------------------------------------
// Contact / communication method icons (used in inquiry form step 5)
// ---------------------------------------------------------------------------
const makeIcon = (size: string, paths: ReactNode) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ verticalAlign: 'middle', marginRight: '0.45rem', flexShrink: 0 }}
  >
    {paths}
  </svg>
);

const CONTACT_ICONS: Record<string, (size: string) => ReactNode> = {
  email: (size) =>
    makeIcon(size, (
      <>
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </>
    )),
  telegram: (size) =>
    makeIcon(size, (
      <>
        <path d="m22 2-7 20-4-9-9-4Z" />
        <path d="M22 2 11 13" />
      </>
    )),
  linkedin: (size) =>
    makeIcon(size, (
      <>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </>
    )),
  facebook: (size) =>
    makeIcon(size, (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    )),
  instagram: (size) =>
    makeIcon(size, (
      <>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </>
    )),
  whatsapp: (size) =>
    makeIcon(size, (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    )),
  discord: (size) =>
    makeIcon(size, (
      <>
        <path d="M15 6H9c-2.3 0-4 1.7-4 4v4c0 2.3 1.7 4 4 4h6c2.3 0 4-1.7 4-4v-4c0-2.3-1.7-4-4-4Z" />
        <circle cx="10" cy="12" r="1" fill="currentColor" stroke="none" />
        <circle cx="14" cy="12" r="1" fill="currentColor" stroke="none" />
        <path d="M10 15c.5.3 1.2.5 2 .5s1.5-.2 2-.5" />
      </>
    )),
};

export function getContactIcon(method: string, size = '16px'): ReactNode {
  const key = method.toLowerCase();
  return CONTACT_ICONS[key]?.(size) ?? null;
}

// ---------------------------------------------------------------------------
// Social platform icons (used in Connect section)
// ---------------------------------------------------------------------------
const SOCIAL_ICONS: Record<string, ReactNode> = {
  threads: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round">
      <path d="M20.5 8C19.5 3.8 16.6 1.6 12 1.6 5.9 1.6 2.9 5.5 2.9 12S6 22.4 12 22.4c5.1 0 8.7-2.6 8.7-6.3 0-3.3-3-5.4-8-5.4-3 0-4.8 1.2-4.8 3.3 0 1.8 1.6 3 3.7 3 3.1 0 4.3-2.5 4.3-6.2 0-3.2-1.4-5-4-5-1.7 0-3 .6-3.9 2"/>
    </svg>
  ),
  x: (
    <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path fillRule="evenodd" d="M2 2h6.4l5.2 7 6-7H22l-7.3 8.5L22.8 22h-6.4l-5.7-7.9L3.9 22H1.4l8.2-9.4L2 2Zm3.4 1.8 11.9 16.4h2.1L7.5 3.8Z"/>
    </svg>
  ),
  github: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
    </svg>
  ),
  linkedin: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  ),
  facebook: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  ),
  instagram: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
};

export function getSocialIcon(platform: string): ReactNode {
  const key = platform.toLowerCase();
  return SOCIAL_ICONS[key] ?? <span>{platform}</span>;
}
