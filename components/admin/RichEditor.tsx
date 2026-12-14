"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef } from "react";

/* -------------------------------------------------------------------------- */
/*  Jodit rich text editor for blog content (saves HTML).                      */
/*  • Loaded only in the browser (Jodit needs `window`).                       */
/*  • Images (toolbar button, paste, drag & drop) upload to Supabase Storage   */
/*    through /api/admin/upload.                                               */
/*  • Pasted Word / Google Docs content is cleaned automatically.              */
/* -------------------------------------------------------------------------- */

const JoditEditor = dynamic(() => import("jodit-react"), {
  ssr: false,
  loading: () => (
    <div className="grid min-h-[560px] place-items-center rounded-b-2xl bg-slate-50 text-sm text-slate-400">
      Loading editor…
    </div>
  ),
});

type UploadResponse = { url?: string; error?: string };

export default function RichEditor({
  value,
  onChange,
  placeholder = "Start writing your post…",
}: {
  value: string;
  onChange: (html: string) => void;
  placeholder?: string;
}) {
  // Jodit keeps its own content — give it the starting value only once,
  // otherwise the cursor jumps to the start on every keystroke.
  const initial = useRef(value);

  const config = useMemo(
    () => ({
      readonly: false,
      placeholder,
      height: 620,
      minHeight: 400,
      toolbarAdaptive: false,
      toolbarSticky: false, // the admin scrolls inside its own panel
      showXPathInStatusbar: false,
      askBeforePasteHTML: false,
      askBeforePasteFromWord: false,
      defaultActionOnPaste: "insert_clear_html" as const,
      spellcheck: true,
      uploader: {
        url: "/api/admin/upload",
        withCredentials: true,
        insertImageAsBase64URI: false,
        imagesExtensions: ["jpg", "jpeg", "png", "webp", "avif", "gif"],
        filesVariableName: () => "file",
        isSuccess: (resp: unknown) => !!(resp as UploadResponse).url,
        getMessage: (resp: unknown) => (resp as UploadResponse).error ?? "Upload failed",
        process: (resp: unknown) => {
          const r = resp as UploadResponse;
          return {
            files: r.url ? [r.url] : [],
            isImages: [true],
            path: "",
            baseurl: "",
            messages: r.error ? [r.error] : [],
          };
        },
      },
    }),
    [placeholder],
  );

  return (
    <div className="admin-rich-editor">
      <JoditEditor value={initial.current} config={config} onChange={onChange} />
      {/* blend Jodit with the admin design */}
      <style>{`
        .admin-rich-editor .jodit-container:not(.jodit_inline) {
          border: 0;
          border-radius: 0 0 1rem 1rem;
          font-family: inherit;
        }
        .admin-rich-editor .jodit-toolbar__box:not(:empty) {
          background: #f8fafc;
          border-bottom: 1px solid #e2e8f0;
        }
        .admin-rich-editor .jodit-workplace + .jodit-status-bar:not(:empty) {
          border-top: 1px solid #f1f5f9;
          border-radius: 0 0 1rem 1rem;
        }
        .admin-rich-editor .jodit-wysiwyg {
          padding: 20px 24px !important;
          font-size: 16px;
          line-height: 1.75;
          color: #1e293b;
        }
        .admin-rich-editor .jodit-wysiwyg h2 { font-size: 1.75em; font-weight: 800; margin: 1.2em 0 .5em; letter-spacing: -0.02em; }
        .admin-rich-editor .jodit-wysiwyg h3 { font-size: 1.35em; font-weight: 700; margin: 1em 0 .4em; }
        .admin-rich-editor .jodit-wysiwyg p { margin: 0 0 1em; }
        .admin-rich-editor .jodit-wysiwyg ul { list-style: disc; padding-left: 1.5em; margin: 0 0 1em; }
        .admin-rich-editor .jodit-wysiwyg ol { list-style: decimal; padding-left: 1.5em; margin: 0 0 1em; }
        .admin-rich-editor .jodit-wysiwyg a { color: var(--color-accent); text-decoration: underline; }
        .admin-rich-editor .jodit-wysiwyg img { max-width: 100%; height: auto; border-radius: 8px; }
        .admin-rich-editor .jodit-wysiwyg blockquote { border-left: 4px solid #cbd5e1; padding-left: 1em; color: #475569; }
        .admin-rich-editor .jodit-wysiwyg table { border-collapse: collapse; width: 100%; }
        .admin-rich-editor .jodit-wysiwyg td, .admin-rich-editor .jodit-wysiwyg th { border: 1px solid #e2e8f0; padding: 6px 10px; }
      `}</style>
    </div>
  );
}
