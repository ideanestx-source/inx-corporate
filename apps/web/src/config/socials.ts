/** All social URLs live here (brief §3). Only active accounts are listed (D10). */
export const SOCIALS = [
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/ideanestx" },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/ideanestx/" },
  { id: "youtube", label: "YouTube", href: "https://youtube.com/@ideanestx-inx" },
] as const;

export type SocialId = (typeof SOCIALS)[number]["id"];
