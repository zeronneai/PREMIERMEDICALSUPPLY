type P = { className?: string };
const base = (className = "h-6 w-6") => ({
  className,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
});

export const IconDrop = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z" /><path d="M9.5 15a2.5 2.5 0 0 0 2.5 2.5" /></svg>
);
export const IconWheelchair = ({ className }: P) => (
  <svg {...base(className)}><circle cx="10" cy="4" r="1.6" /><path d="M10 7v6h6l2.5 5" /><path d="M10 10h5" /><path d="M7.5 11.2A5.5 5.5 0 1 0 15 18" /></svg>
);
export const IconShower = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 20V7a3 3 0 0 1 6 0" /><path d="M7.5 10h5a2.5 2.5 0 0 0-5 0z" /><path d="M8.5 13v1M10 14.5v1M11.5 13v1M13 14.5v1" /><path d="M15 20h5M17.5 13v7" /></svg>
);
export const IconBed = ({ className }: P) => (
  <svg {...base(className)}><path d="M3 18V6M21 18v-5a3 3 0 0 0-3-3h-7v5" /><path d="M3 13h18" /><circle cx="7" cy="10.5" r="1.8" /><path d="M3 18h18" /></svg>
);
export const IconHand = ({ className }: P) => (
  <svg {...base(className)}><path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11" /><path d="M11 10V4.5a1.5 1.5 0 0 1 3 0V11" /><path d="M14 10.5V6a1.5 1.5 0 0 1 3 0v7.5c0 4-2.5 7-6.5 7-3 0-4.5-1.6-6-4.5L3 12.8a1.4 1.4 0 0 1 2.3-1.6L8 14" /></svg>
);
export const IconPhone = ({ className }: P) => (
  <svg {...base(className)}><path d="M5 4h3l1.5 4-2 1.3a11 11 0 0 0 7.2 7.2L16 14.5l4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
);
export const IconTruck = ({ className }: P) => (
  <svg {...base(className)}><path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7" /><circle cx="7" cy="17.5" r="1.8" /><circle cx="17.5" cy="17.5" r="1.8" /></svg>
);
export const IconShield = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 3l7 3v5.5c0 4.4-3 8-7 9.5-4-1.5-7-5.1-7-9.5V6z" /><path d="M9 12l2 2 4-4" /></svg>
);
export const IconChat = ({ className }: P) => (
  <svg {...base(className)}><path d="M4 5h16v11H9l-5 4z" /><path d="M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01" /></svg>
);
export const IconPin = ({ className }: P) => (
  <svg {...base(className)}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const IconClock = ({ className }: P) => (
  <svg {...base(className)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const IconArrow = ({ className = "h-4 w-4" }: P) => (
  <svg {...base(className)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconCheck = ({ className = "h-5 w-5" }: P) => (
  <svg {...base(className)}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const IconStethoscope = ({ className }: P) => (
  <svg {...base(className)}><path d="M6 3v6a4 4 0 0 0 8 0V3" /><path d="M10 13v2a5 5 0 0 0 10 0v-2" /><circle cx="20" cy="11" r="2" /></svg>
);

export const categoryIcon = {
  drop: IconDrop,
  wheelchair: IconWheelchair,
  shower: IconShower,
  bed: IconBed,
  hand: IconHand,
};
