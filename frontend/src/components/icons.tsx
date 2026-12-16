// Small inline icons used across the site. All take className for size and colour.
type P = { className?: string };
const base = { fill: "none", stroke: "currentColor", "aria-hidden": true } as const;

export const LogoMark = ({ className = "size-8", ring = "#121212" }: P & { ring?: string }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle cx="12" cy="16" r="9" fill="none" stroke={ring} strokeWidth="3" />
    <circle cx="20" cy="16" r="9" fill="#E8462B" />
  </svg>
);

export const UserIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><circle cx="12" cy="8" r="4" /><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" /></svg>
);

export const BagIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><path d="M4 9h16l-1 11H5z" /><path d="M9 9V6a3 3 0 0 1 6 0v3" /></svg>
);

export const InstagramIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></svg>
);

export const TikTokIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2.4" strokeLinecap="round" className={className} {...base}><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" /><path d="M14 3c.6 2.6 2.6 4.4 5 4.6" /></svg>
);

export const WhatsAppIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" /></svg>
);

export const MailIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);

export const LinkIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>
);

export const LockIcon = ({ className = "size-4" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><rect x="5" y="11" width="14" height="10" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></svg>
);

export const ImageIcon = ({ className = "size-7" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><rect x="3" y="3" width="18" height="18" rx="3" /><circle cx="9" cy="9" r="2" /><path d="m21 15-5-5L5 21" /></svg>
);

export const CheckIcon = ({ className = "size-10" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2.6" className={className} {...base}><path d="m5 12 5 5 9-10" /></svg>
);

export const RefreshIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><path d="M20 11a8 8 0 1 0-2.3 5.7" /><path d="M20 4v7h-7" /></svg>
);

export const FbBadge = ({ className = "" }: P) => (
  <span className={`text-[13px] font-extrabold tracking-wide ${className}`}>FB</span>
);

export const CartIcon = ({ className = "size-5" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} {...base}><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /></svg>
);

export const SearchIcon = ({ className = "size-[18px]" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" className={className} {...base}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
);

export const TrashIcon = ({ className = "size-[18px]" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" className={className} {...base}><path d="M4 7h16" /><path d="M9 7V4h6v3" /><path d="m6 7 1 13h10l1-13" /></svg>
);

export const ShieldIcon = ({ className = "size-[22px]" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinejoin="round" className={className} {...base}><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z" /><path d="m9 12 2 2 4-4" /></svg>
);

export const TruckIcon = ({ className = "size-[18px]" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2.2" strokeLinecap="round" className={className} {...base}><path d="M3 7h11v9H3z" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="18" r="2" /><circle cx="17" cy="18" r="2" /></svg>
);

export const PlayIcon = ({ className = "size-3.5" }: P) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M7 4v16l13-8z" /></svg>
);

export const FilterIcon = ({ className = "size-[18px]" }: P) => (
  <svg viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" className={className} {...base}><path d="M4 6h16M7 12h10M10 18h4" /></svg>
);
