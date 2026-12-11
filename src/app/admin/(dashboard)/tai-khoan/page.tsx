import { Card } from "@/components/admin/form";
import { PageTitle } from "@/components/admin/page-title";
import { requireStaff } from "@/lib/auth";
import { PasswordForm } from "./password-form";

export default async function AccountPage() {
  const { user, profile } = await requireStaff();
  return (
    <>
      <PageTitle title="Tài khoản" />
      <div className="flex flex-col gap-gutter-lg max-w-2xl">
        <Card title="Thông tin">
          <p className="font-body text-body-md">Email: <strong>{user.email}</strong></p>
          <p className="font-body text-body-md">Vai trò: <strong>{profile.role === "admin" ? "Quản trị viên" : "Biên tập viên"}</strong></p>
        </Card>
        <Card title="Đổi mật khẩu">
          <PasswordForm />
        </Card>
      </div>
    </>
  );
}
