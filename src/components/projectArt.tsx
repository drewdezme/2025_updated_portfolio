// Small line drawings on the project cards. Colors come from the theme.
import type { ReactNode } from 'react'

export const art: Record<string, ReactNode> = {
  cmd: (
    <>
      <path d="M4 14l9 8-9 8" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="24" y="18" width="70" height="8" rx="3.0" fill="var(--line)" />
      <path d="M106 12v20" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="118" y="18" width="52" height="8" rx="3.0" fill="var(--accent)" />
      <rect x="24" y="42" width="110" height="8" rx="3.0" fill="var(--line)" />
      <rect x="24" y="56" width="84" height="8" rx="3.0" fill="var(--line)" />
    </>
  ),
  dash: (
    <>
      <rect x="1" y="3" width="70" height="58" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="12" y="40" width="9" height="12" rx="3.0" fill="var(--line)" />
      <rect x="26" y="28" width="9" height="24" rx="3.0" fill="var(--line)" />
      <rect x="40" y="14" width="9" height="38" rx="3.0" fill="var(--accent)" />
      <rect x="54" y="32" width="9" height="20" rx="3.0" fill="var(--line)" />
      <rect x="84" y="3" width="92" height="25" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="94" y="12" width="50" height="8" rx="3.0" fill="var(--line)" />
      <rect x="84" y="36" width="92" height="25" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <path d="M94 54l16-9 14 6 22-10" fill="none" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  cyber: (
    <>
      <rect x="1" y="14" width="42" height="36" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="10" y="24" width="24" height="8" rx="3.0" fill="var(--line)" />
      <rect x="10" y="36" width="16" height="8" rx="3.0" fill="var(--line)" />
      <path d="M52 32h20m-7-7 7 7-7 7" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="82" y="14" width="42" height="36" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <path d="M95 32a8 8 0 1 0 8-8" fill="none" stroke="var(--line)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M133 32h20m-7-7 7 7-7 7" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M164 33l7 7 13-16" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  sync: (
    <>
      <rect x="1" y="8" width="56" height="48" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="11" y="20" width="36" height="8" rx="3.0" fill="var(--line)" />
      <rect x="11" y="34" width="24" height="8" rx="3.0" fill="var(--line)" />
      <path d="M70 24h36m-8-8 8 8-8 8" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M106 44H70m8-8-8 8 8 8" fill="none" stroke="var(--line)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="119" y="8" width="56" height="48" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="129" y="20" width="36" height="8" rx="3.0" fill="var(--line)" />
      <rect x="129" y="34" width="24" height="8" rx="3.0" fill="var(--line)" />
    </>
  ),
  report: (
    <>
      <rect x="1" y="3" width="46" height="58" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="10" y="14" width="28" height="8" rx="3.0" fill="var(--line)" />
      <rect x="10" y="28" width="28" height="8" rx="3.0" fill="var(--line)" />
      <rect x="10" y="42" width="18" height="8" rx="3.0" fill="var(--line)" />
      <path d="M58 32h20m-7-7 7 7-7 7" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="90" y="3" width="86" height="58" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="101" y="14" width="44" height="8" rx="3.0" fill="var(--accent)" />
      <rect x="101" y="30" width="64" height="8" rx="3.0" fill="var(--line)" />
      <rect x="101" y="44" width="52" height="8" rx="3.0" fill="var(--line)" />
    </>
  ),
  ui: (
    <>
      <rect x="1" y="3" width="100" height="58" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <path d="M1 19h100" fill="none" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="12" y="30" width="44" height="8" rx="3.0" fill="var(--line)" />
      <rect x="12" y="44" width="30" height="8" rx="3.0" fill="var(--line)" />
      <path d="M118 14l6 6 11-13" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="144" y="10" width="32" height="8" rx="3.0" fill="var(--line)" />
      <path d="M118 38l6 6 11-13" fill="none" stroke="var(--accent)" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="144" y="34" width="32" height="8" rx="3.0" fill="var(--line)" />
    </>
  ),
  site: (
    <>
      <rect x="1" y="3" width="120" height="58" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <path d="M1 19h120" fill="none" stroke="var(--line)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="94" cy="33" r="7" fill="var(--accent)" />
      <path d="M3 59c14-20 30-22 44-10s22 0 34-4 28 4 38 14Z" fill="var(--line)" />
    </>
  ),
  dq: (
    <>
      <rect x="0" y="3" width="52" height="14" rx="3.0" fill="var(--line)" />
      <rect x="60" y="3" width="52" height="14" rx="3.0" fill="var(--line)" />
      <rect x="120" y="3" width="52" height="14" rx="3.0" fill="var(--line)" />
      <rect x="0" y="25" width="52" height="14" rx="3.0" fill="var(--line)" />
      <rect x="60" y="25" width="52" height="14" rx="3.0" fill="var(--accent)" />
      <rect x="120" y="25" width="52" height="14" rx="3.0" fill="var(--line)" />
      <rect x="0" y="47" width="52" height="14" rx="3.0" fill="var(--line)" />
      <rect x="60" y="47" width="52" height="14" rx="3.0" fill="var(--line)" />
      <rect x="120" y="47" width="52" height="14" rx="3.0" fill="var(--line)" />
    </>
  ),
  api: (
    <>
      <rect x="1" y="3" width="50" height="58" rx="5" fill="none" stroke="var(--line)" strokeWidth="2" />
      <rect x="11" y="14" width="30" height="6" rx="3.0" fill="var(--line)" />
      <rect x="11" y="28" width="20" height="6" rx="3.0" fill="var(--line)" />
      <rect x="11" y="42" width="26" height="6" rx="3.0" fill="var(--line)" />
      <path d="M62 32h24m-7-7 7 7-7 7" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M100 11l5 5 9-10M100 32l5 5 9-10M101 49l11 10m0-10-11 10" fill="none" stroke="var(--accent)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="126" y="9" width="50" height="8" rx="3.0" fill="var(--line)" />
      <rect x="126" y="30" width="40" height="8" rx="3.0" fill="var(--line)" />
      <rect x="126" y="51" width="46" height="8" rx="3.0" fill="var(--line)" />
    </>
  ),
}
