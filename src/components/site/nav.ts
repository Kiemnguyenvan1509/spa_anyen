export const NAV_ITEMS = [
  { href: "/", label: "Trang chủ" },
  { href: "/dich-vu", label: "Dịch vụ" },
  { href: "/bang-gia", label: "Bảng giá" },
  { href: "/doi-ngu-ktv", label: "Đội ngũ KTV" },
  { href: "/thu-vien", label: "Thư viện" },
  { href: "/blog", label: "Blog" },
  { href: "/lien-he", label: "Liên hệ" },
] as const;

export const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
