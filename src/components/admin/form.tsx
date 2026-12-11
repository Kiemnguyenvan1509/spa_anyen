"use client";
/* eslint-disable @next/next/no-img-element */
import { useActionState, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { ActionState } from "@/lib/actions/common";
import { Icon, cx } from "@/components/site/ui";

type Action = (state: ActionState, fd: FormData) => Promise<ActionState>;

/** Form gọi server action, hiển thị thông báo thành công/lỗi. */
export function ActionForm({ action, children, className, initialMessage }: { action: Action; children: ReactNode; className?: string; initialMessage?: string }) {
  const [state, formAction] = useActionState(action, initialMessage ? { ok: true, message: initialMessage } : null);
  return (
    <form action={formAction} className={className}>
      {state && (
        <div
          role={state.ok ? "status" : "alert"}
          className={cx(
            "flex items-center gap-2 px-gutter-md py-3 rounded-lg font-body text-body-sm mb-gutter-md",
            state.ok ? "bg-sage-tint text-sage-deep" : "bg-[#FDECEA] text-[#8C1D18]",
          )}
        >
          <Icon name={state.ok ? "check_circle" : "error"} className="text-[20px]" />
          {state.message}
        </div>
      )}
      {children}
    </form>
  );
}

export function SubmitButton({ children = "Lưu thay đổi", className }: { children?: ReactNode; className?: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={cx(
        "inline-flex items-center justify-center gap-2 min-h-[48px] px-gutter-lg rounded-full bg-light-primary hover:bg-sage-deep text-light-on-primary font-label text-label-lg disabled:opacity-60",
        className,
      )}
    >
      <Icon name={pending ? "progress_activity" : "save"} className={cx("text-[20px]", pending && "animate-spin")} />
      {pending ? "Đang lưu…" : children}
    </button>
  );
}

export function Field({ label, hint, children, htmlFor }: { label: string; hint?: string; children: ReactNode; htmlFor?: string }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="font-label text-label-lg text-light-on-surface">
        {label}
      </label>
      {children}
      {hint && <p className="font-body text-body-sm text-light-on-surface-variant">{hint}</p>}
    </div>
  );
}

const inputCls =
  "w-full min-h-[48px] rounded-lg border-light-outline-variant bg-white px-3.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-light-primary";

export function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} id={props.id ?? props.name} className={cx(inputCls, props.className)} />;
}

export function Textarea(props: React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea rows={4} {...props} id={props.id ?? props.name} className={cx(inputCls, "py-2.5", props.className)} />;
}

export function Select(props: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} id={props.id ?? props.name} className={cx(inputCls, props.className)} />;
}

export function Toggle({ name, label, defaultChecked }: { name: string; label: string; defaultChecked?: boolean }) {
  return (
    <label className="inline-flex items-center gap-3 min-h-[48px] cursor-pointer select-none">
      <input type="checkbox" name={name} defaultChecked={defaultChecked} className="peer sr-only" />
      <span className="relative w-12 h-7 rounded-full bg-light-outline-variant peer-checked:bg-light-primary transition-colors after:absolute after:top-1 after:left-1 after:w-5 after:h-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5 peer-focus-visible:ring-2 peer-focus-visible:ring-light-primary" />
      <span className="font-label text-label-lg text-light-on-surface">{label}</span>
    </label>
  );
}

/** Chọn ảnh có xem trước. */
export function ImageInput({ name, label, current, hint, aspect = "aspect-[4/3]" }: { name: string; label: string; current?: string; hint?: string; aspect?: string }) {
  const [preview, setPreview] = useState<string | undefined>(current);
  return (
    <Field label={label} hint={hint ?? "JPG, PNG hoặc WEBP, tối đa 5MB."} htmlFor={name}>
      <label
        htmlFor={name}
        className={cx(
          "relative flex flex-col items-center justify-center gap-2 w-full rounded-lg border-2 border-dashed border-light-outline bg-light-surface cursor-pointer overflow-hidden hover:border-light-primary",
          aspect,
        )}
      >
        {preview ? (
          <img src={preview} alt="" className="absolute inset-0 w-full h-full object-cover" />
        ) : (
          <>
            <Icon name="add_photo_alternate" className="text-[36px] text-light-primary" />
            <span className="font-label text-label-md text-light-on-surface-variant">Bấm để chọn ảnh</span>
          </>
        )}
        {preview && (
          <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white/95 font-label text-label-sm shadow">
            <Icon name="edit" className="text-[16px]" /> Đổi ảnh
          </span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="sr-only"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) setPreview(URL.createObjectURL(f));
        }}
      />
    </Field>
  );
}

export function Card({ title, description, children }: { title?: string; description?: string; children: ReactNode }) {
  return (
    <section className="bg-white border border-light-outline-variant rounded-xl p-gutter-lg flex flex-col gap-gutter-md shadow-[0_8px_24px_-6px_rgba(47,74,58,0.06)]">
      {title && (
        <header>
          <h2 className="font-title text-title-lg text-light-on-surface">{title}</h2>
          {description && <p className="font-body text-body-sm text-light-on-surface-variant">{description}</p>}
        </header>
      )}
      {children}
    </section>
  );
}

export function ConfirmButton({ children, message, className }: { children: ReactNode; message: string; className?: string }) {
  return (
    <button
      type="submit"
      onClick={(e) => {
        if (!confirm(message)) e.preventDefault();
      }}
      className={className}
    >
      {children}
    </button>
  );
}
