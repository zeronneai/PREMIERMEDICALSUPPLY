"use client";
/**
 * Tiny client buttons that open the global overlays (inquiry popup, quick finder, Discover video).
 * Server components can render these and pass a serializable preset.
 */
export type InquiryPreset = {
  variant?: "inquiry" | "partner" | "career";
  audience?: "surgeon_practice" | "hospital_asc" | "other";
  lockAudience?: boolean;
  need?: "product_inquiry" | "availability" | "case_support" | "evaluation" | "contact";
  specialty?: string;
};

export const openInquiry = (preset: InquiryPreset = {}) => window.dispatchEvent(new CustomEvent("pm:inquiry", { detail: preset }));
export const openFinder = () => window.dispatchEvent(new CustomEvent("pm:finder"));
export const openDiscover = () => window.dispatchEvent(new CustomEvent("pm:discover"));

type B = { className?: string; children: React.ReactNode; "aria-label"?: string };

export function OpenInquiry({ preset, className = "btn-primary", children, ...rest }: B & { preset?: InquiryPreset }) {
  return <button type="button" className={className} onClick={() => openInquiry(preset)} {...rest}>{children}</button>;
}
export function OpenFinder({ className, children, ...rest }: B) {
  return <button type="button" className={className} onClick={openFinder} {...rest}>{children}</button>;
}
export function OpenDiscover({ className = "btn-ghost", children, ...rest }: B) {
  return <button type="button" className={className} onClick={openDiscover} {...rest}>{children}</button>;
}
