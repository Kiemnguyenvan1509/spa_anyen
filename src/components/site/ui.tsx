import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { formatPhone, telLink, zaloLink } from "@/lib/contact";

const cx = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(" ");

/** Biểu tượng Material Symbols, luôn ẩn với trình đọc màn hình (đi kèm nhãn chữ). */
export function Icon({ name, className, filled }: { name: string; className?: string; filled?: boolean }) {
  return (
    <span
      className={cx("material-symbols-outlined", className)}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}

/** Biểu tượng logo An Yên (hoa sen + người thư giãn), tỉ lệ 7:4. Trang trí, đi kèm tên chữ. */
export function LogoMark({ height = 40, className }: { height?: number; className?: string }) {
  return <Image src="/images/logo-mark.png" alt="" width={Math.round((height * 7) / 4)} height={height} className={className} priority />;
}

const focusRing = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary focus-visible:ring-offset-2";

export function ZaloButton({
  phone,
  label = "Đặt lịch qua Zalo",
  size = "md",
  className,
}: {
  phone: string;
  label?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const sizes = {
    sm: "min-h-[48px] px-gutter-md py-2 text-label-md",
    md: "min-h-[48px] px-gutter-lg py-2.5 text-label-lg",
    lg: "min-h-[56px] px-gutter-xl py-3.5 text-label-lg shadow-md",
  };
  return (
    <a
      href={zaloLink(phone)}
      target="_blank"
      rel="noopener noreferrer"
      className={cx(
        "inline-flex items-center justify-center gap-gutter-sm rounded-full bg-zalo-blue hover:bg-zalo-blue-hover text-light-on-primary font-label transition-colors duration-state-change",
        sizes[size],
        focusRing,
        className,
      )}
    >
      <Icon name="chat" className="text-[20px]" />
      <span>{label}</span>
    </a>
  );
}

export function CallButton({ phone, className, variant = "outline" }: { phone: string; className?: string; variant?: "outline" | "light" }) {
  return (
    <a
      href={telLink(phone)}
      className={cx(
        "inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-2.5 rounded-full font-label text-label-lg tabular-nums transition-colors duration-state-change",
        variant === "outline"
          ? "border border-light-primary text-light-primary hover:bg-light-primary-container"
          : "bg-light-surface-container-low text-light-primary hover:bg-light-primary-container",
        focusRing,
        className,
      )}
    >
      <Icon name="call" className="text-[20px]" />
      <span>{formatPhone(phone)}</span>
    </a>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "primary",
  icon,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
  icon?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cx(
        "inline-flex items-center justify-center gap-gutter-sm min-h-[48px] px-gutter-lg py-2.5 rounded-full font-label text-label-lg transition-colors duration-state-change",
        variant === "primary"
          ? "bg-light-primary hover:bg-sage-deep text-light-on-primary"
          : "border border-light-primary text-light-primary hover:bg-light-primary-container bg-light-surface-container-low",
        focusRing,
        className,
      )}
    >
      <span>{children}</span>
      {icon && <Icon name={icon} className="text-[20px]" />}
    </Link>
  );
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cx("max-w-[1240px] mx-auto px-page-margin lg:px-gutter-xl", className)}>{children}</div>;
}

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
      <div className="flex flex-col gap-gutter-sm max-w-2xl">
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-surface text-balance">{title}</h2>
        {subtitle && <p className="font-body text-body-md text-light-on-surface-variant text-pretty">{subtitle}</p>}
      </div>
      {action && <div className="self-start md:self-auto">{action}</div>}
    </div>
  );
}

export function PageHeader({ title, subtitle, crumbs }: { title: string; subtitle?: string; crumbs: { label: string; href?: string }[] }) {
  return (
    <section className="bg-light-surface-container border-b border-light-outline-variant py-gutter-xl lg:py-section">
      <Container className="flex flex-col gap-gutter-sm">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-label text-label-md text-light-on-surface-variant">
          <Link href="/" className="hover:text-light-primary">
            Trang chủ
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-2">
              <span aria-hidden="true">/</span>
              {c.href ? (
                <Link href={c.href} className="hover:text-light-primary">
                  {c.label}
                </Link>
              ) : (
                <span className="text-light-primary" aria-current="page">
                  {c.label}
                </span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-on-surface text-balance">{title}</h1>
        {subtitle && <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl text-pretty">{subtitle}</p>}
      </Container>
    </section>
  );
}

export function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5 text-terracotta-deep" role="img" aria-label={`Đánh giá ${rating} sao`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Icon key={i} name="star" filled={i < rating} className="text-[20px]" />
      ))}
    </div>
  );
}

export function CtaBand({ phone, title = "Cơ thể bạn xứng đáng được nghỉ ngơi", subtitle = "Nhắn Zalo ngay để được tư vấn và giữ chỗ" }: { phone: string; title?: string; subtitle?: string }) {
  return (
    <section className="bg-sage-deep text-light-on-primary py-section">
      <Container className="text-center flex flex-col items-center gap-gutter-md">
        <Icon name="spa" className="text-[36px] text-light-primary-container" />
        <h2 className="font-headline text-headline-lg-mobile lg:text-headline-lg text-light-on-primary text-balance max-w-2xl">{title}</h2>
        <p className="font-body text-body-lg text-light-primary-container text-pretty max-w-xl">{subtitle}</p>
        <div className="flex flex-col sm:flex-row items-center gap-gutter-md pt-gutter-xs">
          <ZaloButton phone={phone} label="Đặt lịch qua Zalo ngay" size="lg" />
          <CallButton phone={phone} variant="light" className="min-h-[56px] px-gutter-xl" />
        </div>
      </Container>
    </section>
  );
}

export function Chip({ children, tone = "primary" }: { children: ReactNode; tone?: "primary" | "secondary" | "neutral" }) {
  const tones = {
    primary: "bg-light-primary-container text-light-on-primary-container",
    secondary: "bg-light-secondary-container text-light-on-secondary-container",
    neutral: "bg-light-surface-container text-light-on-surface",
  };
  return <span className={cx("inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-label text-label-sm", tones[tone])}>{children}</span>;
}

export { cx };
