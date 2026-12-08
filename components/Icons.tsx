type P = { className?: string };
const base = (className = "h-6 w-6") => ({
  className,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
});

export const IconArrow = ({ className }: P) => <svg {...base(className)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const IconCheck = ({ className }: P) => <svg {...base(className)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
export const IconShield = ({ className }: P) => <svg {...base(className)}><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z" /><path d="M9 12l2 2 4-4" /></svg>;
export const IconPlay = ({ className }: P) => <svg {...base(className)}><path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none" /></svg>;
export const IconLinkedIn = ({ className }: P) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.06c.53-1 1.83-2.06 3.76-2.06 4.02 0 4.76 2.65 4.76 6.08V21h-4v-5.2c0-1.24-.02-2.84-1.73-2.84-1.73 0-2 1.35-2 2.75V21h-4z" /></svg>
);
export const IconMail = ({ className }: P) => <svg {...base(className)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3.5 6.5l8.5 6 8.5-6" /></svg>;
export const IconPhone = ({ className }: P) => <svg {...base(className)}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>;
export const IconPin = ({ className }: P) => <svg {...base(className)}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>;

/** Audience icons */
export const IconScalpel = ({ className }: P) => <svg {...base(className)}><path d="M3 21l9.5-9.5" /><path d="M12.5 11.5L19 5a2.1 2.1 0 0 1 3 3l-6.5 6.5z" /><path d="M14 13l-3-3" /></svg>;
export const IconHospital = ({ className }: P) => <svg {...base(className)}><path d="M4 21V7l8-4 8 4v14" /><path d="M9 21v-4h6v4" /><path d="M12 7.5v5M9.5 10h5" /></svg>;
export const IconFactory = ({ className }: P) => <svg {...base(className)}><path d="M3 21V10l5 3V10l5 3V6l8-3v18z" /><path d="M7 17h2M12 17h2M17 17h1" /></svg>;
export const IconPeople = ({ className }: P) => <svg {...base(className)}><circle cx="9" cy="8" r="3" /><path d="M3 20a6 6 0 0 1 12 0" /><path d="M16 5.5a3 3 0 0 1 0 5.5M21 20a6 6 0 0 0-4-5.6" /></svg>;

/** Pillars */
export const IconBox = ({ className }: P) => <svg {...base(className)}><path d="M3 7.5L12 3l9 4.5v9L12 21l-9-4.5z" /><path d="M3 7.5l9 4.5 9-4.5M12 12v9" /></svg>;
export const IconHandshake = ({ className }: P) => <svg {...base(className)}><path d="M2 12l4-4 4 2 2-2 4 1 6 4" /><path d="M6 8v6l5 4 2-1 2 1 3-3" /><path d="M10 14l2 2M12 12l3 3" /></svg>;
export const IconChart = ({ className }: P) => <svg {...base(className)}><path d="M4 20V4M4 20h16" /><path d="M8 15l3.5-4 3 2.5L20 7" /></svg>;

export const audienceIcon = { surgeon_practice: IconScalpel, hospital_asc: IconHospital, manufacturer: IconFactory } as const;
export const pillarIcon = { products: IconBox, partnerships: IconHandshake, performance: IconChart } as const;
