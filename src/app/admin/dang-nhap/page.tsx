import Image from "next/image";
import { isSupabaseConfigured } from "@/lib/env";
import { LoginForm } from "./login-form";

type Props = { searchParams: Promise<{ loi?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { loi } = await searchParams;
  return (
    <main className="min-h-screen flex items-center justify-center p-page-margin bg-light-surface">
      <div className="w-full max-w-[440px] bg-white border border-light-outline-variant rounded-xl p-gutter-xl shadow-[0_8px_24px_-6px_rgba(47,74,58,0.08)] flex flex-col gap-gutter-lg">
        <div className="flex flex-col items-center gap-gutter-sm text-center">
          <Image src="/images/logo.png" alt="Logo Massage Khiếm Thị An Yên" width={180} height={120} priority />
          <h1 className="font-headline text-headline-md text-light-on-surface">Đăng nhập trang quản trị</h1>
          <p className="font-body text-body-sm text-light-on-surface-variant">Massage Khiếm Thị An Yên</p>
        </div>
        {!isSupabaseConfigured && (
          <p role="alert" className="px-gutter-md py-3 rounded-lg bg-light-secondary-container text-light-on-secondary-container font-body text-body-sm">
            Chưa kết nối Supabase. Hãy điền <code>NEXT_PUBLIC_SUPABASE_URL</code> và <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> trong file <code>.env.local</code>.
          </p>
        )}
        {loi === "khong-co-quyen" && (
          <p role="alert" className="px-gutter-md py-3 rounded-lg bg-[#FDECEA] text-[#8C1D18] font-body text-body-sm">
            Tài khoản này chưa được cấp quyền quản trị.
          </p>
        )}
        <LoginForm />
        <p className="font-body text-body-sm text-light-on-surface-variant text-center">Quên mật khẩu? Liên hệ người phụ trách kỹ thuật để đặt lại.</p>
      </div>
    </main>
  );
}
