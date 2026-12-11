import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-4 p-8 text-center bg-light-surface">
      <p className="font-label text-label-lg text-sage-deep">404</p>
      <h1 className="font-display text-display-lg-mobile text-light-on-surface">Không tìm thấy trang</h1>
      <p className="font-body text-body-md text-light-on-surface-variant">Trang bạn tìm có thể đã được đổi tên hoặc không còn tồn tại.</p>
      <Link href="/" className="inline-flex items-center min-h-[48px] px-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg">
        Về trang chủ
      </Link>
    </main>
  );
}
