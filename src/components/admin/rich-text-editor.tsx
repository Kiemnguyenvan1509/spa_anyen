"use client";

import Image from "@tiptap/extension-image";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useId, useState } from "react";
import { Icon, cx } from "@/components/site/ui";
import { uploadPostImage } from "@/lib/actions/posts";

type Props = { name: string; defaultValue?: string | null; label: string; allowImages?: boolean; minHeight?: string };

/** Trình soạn thảo đơn giản cho chủ spa: tiêu đề, in đậm, danh sách, trích dẫn, liên kết, ảnh. */
export function RichTextEditor({ name, defaultValue, label, allowImages = true, minHeight = "min-h-[320px]" }: Props) {
  const [html, setHtml] = useState(defaultValue ?? "");
  const [uploading, setUploading] = useState(false);
  const fileId = useId();

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit.configure({ heading: { levels: [2, 3] }, link: { openOnClick: false } }), Image],
    content: defaultValue ?? "",
    editorProps: {
      attributes: {
        class: cx("prose-anyen font-body text-body-md text-light-on-surface px-gutter-md py-3 focus:outline-none", minHeight),
        "aria-label": label,
      },
    },
    onUpdate: ({ editor }) => setHtml(editor.isEmpty ? "" : editor.getHTML()),
  });

  const state = useEditorState({
    editor,
    selector: ({ editor: e }) =>
      e && {
        bold: e.isActive("bold"),
        italic: e.isActive("italic"),
        h2: e.isActive("heading", { level: 2 }),
        h3: e.isActive("heading", { level: 3 }),
        ul: e.isActive("bulletList"),
        ol: e.isActive("orderedList"),
        quote: e.isActive("blockquote"),
        link: e.isActive("link"),
      },
  });

  const btn = (active: boolean | undefined, icon: string, title: string, run: () => void) => (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={!!active}
      onClick={run}
      className={cx("inline-flex items-center justify-center w-10 h-10 rounded-md", active ? "bg-light-primary text-light-on-primary" : "hover:bg-light-surface-container")}
    >
      <Icon name={icon} className="text-[20px]" />
    </button>
  );

  const setLink = () => {
    if (!editor) return;
    const prev = editor.getAttributes("link").href as string | undefined;
    const url = window.prompt("Dán đường link (để trống để bỏ link):", prev ?? "https://");
    if (url === null) return;
    if (!url || url === "https://") editor.chain().focus().unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const onImage = async (file: File) => {
    if (!editor) return;
    setUploading(true);
    const fd = new FormData();
    fd.set("file", file);
    const res = await uploadPostImage(fd);
    setUploading(false);
    if (res.url) editor.chain().focus().setImage({ src: res.url, alt: file.name.replace(/\.[^.]+$/, "") }).run();
    else alert(res.error ?? "Không tải được ảnh.");
  };

  const c = () => editor?.chain().focus();

  return (
    <div className="flex flex-col gap-1.5">
      <span className="font-label text-label-lg text-light-on-surface">{label}</span>
      <div className="rounded-lg border border-light-outline-variant bg-white overflow-hidden focus-within:border-light-primary">
        <div role="toolbar" aria-label="Định dạng" className="flex flex-wrap gap-0.5 p-1 border-b border-light-outline-variant bg-light-surface">
          {btn(state?.h2, "format_h2", "Tiêu đề lớn", () => c()?.toggleHeading({ level: 2 }).run())}
          {btn(state?.h3, "format_h3", "Tiêu đề nhỏ", () => c()?.toggleHeading({ level: 3 }).run())}
          {btn(state?.bold, "format_bold", "In đậm", () => c()?.toggleBold().run())}
          {btn(state?.italic, "format_italic", "In nghiêng", () => c()?.toggleItalic().run())}
          {btn(state?.ul, "format_list_bulleted", "Danh sách chấm", () => c()?.toggleBulletList().run())}
          {btn(state?.ol, "format_list_numbered", "Danh sách số", () => c()?.toggleOrderedList().run())}
          {btn(state?.quote, "format_quote", "Trích dẫn", () => c()?.toggleBlockquote().run())}
          {btn(state?.link, "link", "Chèn link", setLink)}
          {allowImages && (
            <label htmlFor={fileId} title="Chèn ảnh" className="inline-flex items-center justify-center w-10 h-10 rounded-md hover:bg-light-surface-container cursor-pointer">
              <Icon name={uploading ? "progress_activity" : "image"} className={cx("text-[20px]", uploading && "animate-spin")} />
              <span className="sr-only">Chèn ảnh</span>
            </label>
          )}
          {btn(false, "undo", "Hoàn tác", () => c()?.undo().run())}
          {btn(false, "redo", "Làm lại", () => c()?.redo().run())}
        </div>
        <EditorContent editor={editor} />
      </div>
      <input type="hidden" name={name} value={html} />
      {allowImages && (
        <input
          id={fileId}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          className="sr-only"
          tabIndex={-1}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onImage(f);
            e.target.value = "";
          }}
        />
      )}
    </div>
  );
}
