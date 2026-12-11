"use client";

import { useState } from "react";
import { ActionForm, Field, Input, SubmitButton } from "@/components/admin/form";
import { Icon } from "@/components/site/ui";
import { signIn } from "@/lib/actions/auth";

export function LoginForm() {
  const [show, setShow] = useState(false);
  return (
    <ActionForm action={signIn} className="flex flex-col gap-gutter-md">
      <Field label="Email" htmlFor="email">
        <Input name="email" type="email" autoComplete="email" required />
      </Field>
      <Field label="Mật khẩu" htmlFor="password">
        <div className="relative">
          <Input name="password" type={show ? "text" : "password"} autoComplete="current-password" required className="pr-14" />
          <button
            type="button"
            onClick={() => setShow((v) => !v)}
            aria-label={show ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            className="absolute right-1 top-1/2 -translate-y-1/2 w-12 h-12 inline-flex items-center justify-center text-light-on-surface-variant"
          >
            <Icon name={show ? "visibility_off" : "visibility"} />
          </button>
        </div>
      </Field>
      <SubmitButton className="w-full mt-gutter-sm">Đăng nhập</SubmitButton>
    </ActionForm>
  );
}
