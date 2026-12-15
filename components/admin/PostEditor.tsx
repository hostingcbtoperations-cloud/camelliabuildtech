"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { formatDateTime, readTimeFor, slugify, wordCount } from "@/lib/admin/format";
import type { Blog as BaseBlog } from "@/lib/admin/types";

// works even before you add published_at to lib/admin/types.ts
type Blog = BaseBlog & { published_at?: string | null };
import { btn, Card, CardHead, field, labelCls } from "./ui";
import { api, Toast, useToast } from "./Toast";
import { IconArrowLeft, IconExternal, IconImage, IconTrash, IconUpload } from "./icons";
import type { PageSeo } from "@/lib/seo-shared";
import BlogSeoPanel, { blogSeoFrom, schemaError, type BlogSeo } from "./seo/BlogSeoPanel";
import RichEditor from "./RichEditor";

/* ISO string  <->  value for <input type="datetime-local"> (browser's local time, e.g. IST) */
function toLocalInput(iso?: string | null) {
  if (!iso) return "";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}
function fromLocalInput(v: string): string | null {
  if (!v) return null;
  const d = new Date(v);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}
function todayLocal() {
  return toLocalInput(new Date().toISOString()).slice(0, 10);
}

/* separate Date + Time inputs; value is "YYYY-MM-DDTHH:mm" or "" */
function DateTimeField({
  id,
  value,
  onChange,
  defaultTime = "09:00",
}: {
  id: string;
  value: string;
  onChange: (v: string) => void;
  defaultTime?: string;
}) {
  const date = value.slice(0, 10);
  const time = value.slice(11, 16);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_120px] gap-2">
      <input
        id={id}
        type="date"
        aria-label="Date"
        value={date}
        onChange={(e) => onChange(e.target.value ? `${e.target.value}T${time || defaultTime}` : "")}
        className={field}
      />
      <input
        type="time"
        aria-label="Time"
        value={time}
        onChange={(e) => {
          if (!e.target.value) return;
          onChange(`${date || todayLocal()}T${e.target.value}`);
        }}
        className={field}
      />
    </div>
  );
}

/* small on/off switch */
function Switch({
  checked,
  onChange,
  label,
  desc,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  desc?: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 px-4 py-3 text-left transition hover:bg-slate-50"
    >
      <span>
        <span className="block text-sm font-medium text-slate-800">{label}</span>
        {desc && <span className="block text-xs text-slate-500">{desc}</span>}
      </span>
      <span
        className={cn(
          "relative h-6 w-11 shrink-0 rounded-full transition-colors",
          checked ? "bg-accent" : "bg-slate-300",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 size-5 rounded-full bg-[#FAF9F6] shadow transition-transform",
            checked && "translate-x-5",
          )}
        />
      </span>
    </button>
  );
}

export default function PostEditor({
  initial,
  categories = [],
  initialSeo = null,
  siteUrl = "",
}: {
  initial?: Blog;
  categories?: string[];
  initialSeo?: PageSeo | null;
  siteUrl?: string;
}) {
  const router = useRouter();
  const isEdit = !!initial;
  const fileRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(isEdit); // once edited manually, stop auto-generating
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [category, setCategory] = useState(initial?.category ?? "");
  const [cover, setCover] = useState(initial?.cover_image ?? "");
  const [authorName, setAuthorName] = useState(initial?.author_name ?? "Camellia Buildtech");
  const [authorAvatar, setAuthorAvatar] = useState(initial?.author_avatar ?? "");
  const [readTime, setReadTime] = useState(initial?.read_time ?? "");
  const [readTouched, setReadTouched] = useState(!!initial?.read_time);
  const [published, setPublished] = useState(initial?.published ?? false);
  const [featured, setFeatured] = useState(initial?.featured ?? false);
  // publish date: empty = now, future = scheduled (goes live automatically), past = backdated
  const [publishAt, setPublishAt] = useState(toLocalInput(initial?.published_at));
  // created date: editable, e.g. for imported / old posts
  const [createdAt, setCreatedAt] = useState(toLocalInput(initial?.created_at));

  const [saving, setSaving] = useState<null | "draft" | "publish">(null);
  const [uploading, setUploading] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [dirty, setDirty] = useState(false);
  const [toast, showToast] = useToast();
  const [seo, setSeoState] = useState<BlogSeo>(() => blogSeoFrom(initialSeo));
  const setSeo = (v: BlogSeo) => {
    setSeoState(v);
    setDirty(true);
  };

  // auto slug + read time
  useEffect(() => {
    if (!slugTouched) setSlug(slugify(title));
  }, [title, slugTouched]);
  useEffect(() => {
    if (!readTouched) setReadTime(content.trim() ? readTimeFor(content) : "");
  }, [content, readTouched]);

  // warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const onLeave = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [dirty]);

  const touch =
    <T,>(set: (v: T) => void) =>
    (v: T) => {
      set(v);
      setDirty(true);
    };

  /* ---------- cover upload ---------- */
  const upload = async (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return showToast("Please choose an image file", "error");
    if (file.size > 5 * 1024 * 1024) return showToast("Image is larger than 5 MB", "error");
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await api<{ url: string }>("/api/admin/upload", { method: "POST", body: fd });
      setCover(res.url);
      setDirty(true);
      showToast("Image uploaded");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Upload failed", "error");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  /* ---------- schedule state ---------- */
  const publishIso = fromLocalInput(publishAt);
  const isFuture = !!publishIso && new Date(publishIso).getTime() > Date.now();
  const scheduled = published && isFuture; // published flag on, but date not reached yet
  const live = published && !isFuture;

  /* ---------- save ---------- */
  const save = async (publish: boolean) => {
    if (title.trim().length < 3) return showToast("Please add a title (at least 3 characters)", "error");
    if (slug.length < 3) return showToast("Please add a URL slug", "error");
    if (publishAt && !publishIso) return showToast("Publish date is not valid", "error");
    if (createdAt && !fromLocalInput(createdAt)) return showToast("Created date is not valid", "error");
    const seoErr = schemaError(seo.schema);
    if (seoErr) return showToast(`SEO schema: ${seoErr}`, "error");

    setSaving(publish ? "publish" : "draft");
    const body = {
      title: title.trim(),
      slug,
      excerpt,
      content,
      category: category.trim(),
      cover_image: cover,
      author_name: authorName,
      author_avatar: authorAvatar,
      read_time: readTime,
      published: publish,
      featured,
      // publishing with no date = go live now
      published_at: publish ? (publishIso ?? new Date().toISOString()) : publishIso,
      ...(createdAt ? { created_at: fromLocalInput(createdAt) } : {}),
    };

    try {
      const res = await api<{ data: Blog }>(isEdit ? `/api/admin/blogs/${initial.id}` : "/api/admin/blogs", {
        method: isEdit ? "PATCH" : "POST",
        body: JSON.stringify(body),
      });
      setPublished(res.data.published);
      setPublishAt(toLocalInput(res.data.published_at));
      setCreatedAt(toLocalInput(res.data.created_at));
      const savedFuture =
        !!res.data.published_at && new Date(res.data.published_at).getTime() > Date.now();

      // save the SEO section for /blog/<slug> (moves it if the slug changed)
      try {
        await api("/api/admin/seo", {
          method: "PUT",
          body: JSON.stringify({
            path: `/blog/${res.data.slug}`,
            from_path: isEdit && initial.slug !== res.data.slug ? `/blog/${initial.slug}` : undefined,
            label: res.data.title,
            group_name: "Blog",
            default_title: `${res.data.title} | Camellia Buildtech`,
            default_description: res.data.excerpt ?? "",
            default_og_image: res.data.cover_image ?? "",
            title: seo.title,
            description: seo.description,
            canonical: seo.canonical,
            robots_index: seo.robots_index,
            robots_follow: seo.robots_follow,
            og_title: seo.og_title,
            og_description: seo.og_description,
            og_image: seo.og_image,
            schema_json: seo.schema,
            in_sitemap: seo.in_sitemap,
          }),
        });
      } catch (e) {
        showToast(`Post saved, but SEO failed: ${e instanceof Error ? e.message : "error"}`, "error");
        setDirty(false);
        if (!isEdit) router.replace(`/admin/posts/${res.data.id}`);
        return;
      }

      setDirty(false);
      showToast(
        !publish
          ? "Draft saved"
          : savedFuture
            ? `Scheduled for ${formatDateTime(res.data.published_at!)}`
            : "Post published",
      );
      if (!isEdit) router.replace(`/admin/posts/${res.data.id}`);
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Save failed", "error");
    } finally {
      setSaving(null);
    }
  };

  /* ---------- delete ---------- */
  const remove = async () => {
    if (!initial) return;
    if (!confirmDelete) {
      setConfirmDelete(true);
      setTimeout(() => setConfirmDelete(false), 4000);
      return;
    }
    try {
      await api(`/api/admin/blogs/${initial.id}`, { method: "DELETE" });
      setDirty(false);
      router.replace("/admin/posts");
      router.refresh();
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Delete failed", "error");
    }
  };

  const words = wordCount(content);

  return (
    <>
      {/* ---------- Header ---------- */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 sm:mb-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/admin/posts" aria-label="Back to posts" className={btn.icon}>
            <IconArrowLeft />
          </Link>
          <div className="min-w-0">
            <h1 className="truncate text-[26px] leading-tight font-bold tracking-[-0.04em] sm:text-[30px]">
              {isEdit ? "Edit post" : "New post"}
            </h1>
            <p className="truncate text-sm text-slate-500">
              {isEdit ? `Last updated ${formatDateTime(initial.updated_at)}` : "Write a new blog post"}
              {dirty && <span className="ml-2 font-medium text-amber-600">• Unsaved changes</span>}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {isEdit && live && (
            <a href={`/blog/${initial.slug}`} target="_blank" rel="noreferrer" className={btn.secondary}>
              <IconExternal width={16} height={16} /> View
            </a>
          )}
          <button type="button" onClick={() => save(false)} disabled={!!saving || uploading} className={btn.secondary}>
            {saving === "draft" ? "Saving…" : published ? "Unpublish" : "Save draft"}
          </button>
          <button type="button" onClick={() => save(true)} disabled={!!saving || uploading} className={btn.primary}>
            {saving === "publish"
              ? isFuture
                ? "Scheduling…"
                : "Publishing…"
              : isFuture
                ? scheduled
                  ? "Update schedule"
                  : "Schedule"
                : published
                  ? "Update"
                  : "Publish"}
          </button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* ============ Main column ============ */}
        <div className="min-w-0 space-y-6">
          <Card className="space-y-5 p-5 sm:p-6">
            <div>
              <label htmlFor="title" className={labelCls}>
                Title
              </label>
              <input
                id="title"
                value={title}
                onChange={(e) => touch(setTitle)(e.target.value)}
                placeholder="e.g. How to choose the right contractor"
                className={cn(field, "h-12 text-base font-semibold")}
              />
            </div>

            <div>
              <label htmlFor="slug" className={labelCls}>
                URL slug
              </label>
              <div className="flex overflow-hidden rounded-xl border border-slate-200 transition focus-within:border-accent focus-within:ring-4 focus-within:ring-accent/15">
                <span className="hidden items-center border-r border-slate-200 bg-slate-50 px-3 text-sm text-slate-500 sm:flex">
                  /blog/
                </span>
                <input
                  id="slug"
                  value={slug}
                  onChange={(e) => {
                    setSlugTouched(true);
                    touch(setSlug)(slugify(e.target.value));
                  }}
                  placeholder="post-url"
                  className="h-10 min-w-0 flex-1 px-3.5 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="excerpt" className={labelCls}>
                Short description <span className="font-normal text-slate-400">({excerpt.length}/300)</span>
              </label>
              <textarea
                id="excerpt"
                value={excerpt}
                maxLength={300}
                onChange={(e) => touch(setExcerpt)(e.target.value)}
                rows={3}
                placeholder="One or two lines shown on the blog listing and in Google results"
                className={cn(field, "h-auto resize-none py-2.5")}
              />
            </div>
          </Card>

          <Card>
            <CardHead
              title="Content"
              desc="Headings, lists, links, images, tables — saved as HTML"
              action={
                <span className="shrink-0 text-xs text-slate-500">
                  {words} words · {readTime || "0 min read"}
                </span>
              }
            />
            <RichEditor
              value={content}
              onChange={(html) => {
                if (html !== content) touch(setContent)(html);
              }}
            />
          </Card>

          {/* SEO: meta, robots, canonical, OG, schema */}
          <BlogSeoPanel
            value={seo}
            onChange={setSeo}
            slug={slug}
            postTitle={title}
            excerpt={excerpt}
            cover={cover}
            siteUrl={siteUrl || "https://camelliabuildtech.com"}
          />
        </div>

        {/* ============ Sidebar ============ */}
        <div className="space-y-6 xl:sticky xl:top-0 xl:self-start">
          <Card>
            <CardHead title="Visibility" />
            <div className="space-y-3 p-5">
              <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm">
                <span className="text-slate-600">Status</span>
                <span
                  className={cn(
                    "font-semibold",
                    scheduled ? "text-amber-600" : live ? "text-emerald-600" : "text-slate-500",
                  )}
                >
                  {scheduled ? "Scheduled" : live ? "Published" : "Draft"}
                </span>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="publishAt" className={cn(labelCls, "mb-0")}>
                    Publish date &amp; time
                  </label>
                  {publishAt && (
                    <button
                      type="button"
                      onClick={() => touch(setPublishAt)("")}
                      className="text-xs font-medium text-accent hover:underline"
                    >
                      Clear (publish now)
                    </button>
                  )}
                </div>
                <DateTimeField id="publishAt" value={publishAt} onChange={touch(setPublishAt)} />
                <p className="mt-1.5 text-xs text-slate-500">
                  {isFuture
                    ? `Goes live automatically on ${formatDateTime(publishIso!)}.`
                    : publishAt
                      ? "Date in the past — post will show this date."
                      : "Empty = publish immediately. Pick a future time to schedule."}
                </p>
              </div>
              <Switch
                checked={featured}
                onChange={touch(setFeatured)}
                label="Featured post"
                desc="Highlight on the home / blog page"
              />
            </div>
          </Card>

          <Card>
            <CardHead title="Cover image" />
            <div className="p-5">
              {cover ? (
                <div className="relative overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={cover} alt="" className="aspect-[16/10] w-full bg-slate-100 object-cover" />
                  <div className="absolute top-2 right-2 flex gap-1.5">
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#FAF9F6]/95 px-2.5 text-xs font-semibold text-slate-700 shadow"
                    >
                      <IconUpload width={14} height={14} /> Replace
                    </button>
                    <button
                      type="button"
                      onClick={() => touch(setCover)("")}
                      className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-[#FAF9F6]/95 px-2.5 text-xs font-semibold text-red-600 shadow"
                    >
                      <IconTrash width={14} height={14} /> Remove
                    </button>
                  </div>
                  {uploading && (
                    <div className="absolute inset-0 grid place-items-center bg-[#FAF9F6]/70 text-sm font-semibold">
                      Uploading…
                    </div>
                  )}
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileRef.current?.click()}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    void upload(e.dataTransfer.files[0]);
                  }}
                  disabled={uploading}
                  className="flex aspect-[16/10] w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 text-center transition hover:border-accent hover:bg-accent/5 disabled:cursor-wait"
                >
                  {uploading ? (
                    <>
                      <span className="size-6 animate-spin rounded-full border-2 border-slate-300 border-t-accent" />
                      <span className="text-sm font-semibold text-slate-700">Uploading…</span>
                    </>
                  ) : (
                    <>
                      <span className="grid size-11 place-items-center rounded-full bg-[#FAF9F6] text-slate-500 shadow-sm">
                        <IconUpload />
                      </span>
                      <span className="text-sm font-semibold text-slate-700">Click or drag & drop</span>
                      <span className="text-xs text-slate-400">JPG, PNG, WEBP · max 5 MB</span>
                    </>
                  )}
                </button>
              )}
              <input
                ref={fileRef}
                type="file"
                accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
                className="sr-only"
                onChange={(e) => void upload(e.target.files?.[0])}
              />
              <label
                htmlFor="coverUrl"
                className="mt-4 mb-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-500"
              >
                <IconImage width={14} height={14} /> or paste an image URL
              </label>
              <input
                id="coverUrl"
                value={cover}
                onChange={(e) => touch(setCover)(e.target.value)}
                placeholder="https://…"
                className={field}
              />
            </div>
          </Card>

          <Card>
            <CardHead title="Details" />
            <div className="space-y-4 p-5">
              <div>
                <label htmlFor="category" className={labelCls}>
                  Category
                </label>
                <input
                  id="category"
                  list="blog-categories"
                  value={category}
                  onChange={(e) => touch(setCategory)(e.target.value)}
                  placeholder="e.g. Construction"
                  className={field}
                />
                <datalist id="blog-categories">
                  {categories.map((c) => (
                    <option key={c} value={c} />
                  ))}
                </datalist>
              </div>
              <div>
                <label htmlFor="createdAt" className={labelCls}>
                  Created date &amp; time{" "}
                  {!isEdit && <span className="font-normal text-slate-400">(optional — auto if empty)</span>}
                </label>
                <DateTimeField id="createdAt" value={createdAt} onChange={touch(setCreatedAt)} />
              </div>
              <div>
                <label htmlFor="readTime" className={labelCls}>
                  Read time
                </label>
                <input
                  id="readTime"
                  value={readTime}
                  onChange={(e) => {
                    setReadTouched(true);
                    touch(setReadTime)(e.target.value);
                  }}
                  placeholder="Auto: based on content"
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="author" className={labelCls}>
                  Author name
                </label>
                <input
                  id="author"
                  value={authorName}
                  onChange={(e) => touch(setAuthorName)(e.target.value)}
                  className={field}
                />
              </div>
              <div>
                <label htmlFor="avatar" className={labelCls}>
                  Author avatar URL <span className="font-normal text-slate-400">(optional)</span>
                </label>
                <input
                  id="avatar"
                  value={authorAvatar}
                  onChange={(e) => touch(setAuthorAvatar)(e.target.value)}
                  placeholder="https://…"
                  className={field}
                />
              </div>
            </div>
          </Card>

          {isEdit && (
            <Card className="p-5">
              <p className="text-sm text-slate-500">
                {initial.views_count.toLocaleString("en-IN")} views · created {formatDateTime(initial.created_at)}
              </p>
              <button
                type="button"
                onClick={remove}
                className={cn(
                  "mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition",
                  confirmDelete
                    ? "border-red-600 bg-red-600 text-white"
                    : "border-red-200 bg-[#FAF9F6] text-red-600 hover:bg-red-50",
                )}
              >
                <IconTrash /> {confirmDelete ? "Click again to delete permanently" : "Delete post"}
              </button>
            </Card>
          )}
        </div>
      </div>

      <Toast toast={toast} />
    </>
  );
}