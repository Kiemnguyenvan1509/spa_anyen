"use client";

import { ActionForm, Field, Input, SubmitButton } from "@/components/admin/form";
import { changePassword } from "@/lib/actions/auth";

export function PasswordForm() {
  return (
    <ActionForm action={changePassword} className="flex flex-col gap-gutter-md max-w-md">
      <Field label="Mật khẩu mới" htmlFor="password" hint="Ít nhất 8 ký tự."><Input name="password" type="password" autoComplete="new-password" required /></Field>
      <Field label="Nhập lại mật khẩu mới" htmlFor="confirm"><Input name="confirm" type="password" autoComplete="new-password" required /></Field>
      <SubmitButton>Đổi mật khẩu</SubmitButton>
    </ActionForm>
  );
}
