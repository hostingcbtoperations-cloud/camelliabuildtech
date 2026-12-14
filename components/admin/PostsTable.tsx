"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/admin/format";
import type { BlogListItem } from "@/lib/admin/types";
import {
  btn,
  Card,
  CategoryBadge,
  Empty,
  ErrorBox,
  FeaturedBadge,
  field,
  PostStatusBadge,
  PostThumb,
  SkeletonRows,
  Tabs,
} from "./ui";
import { api, Toast, useToast } from "./Toast";
import { IconEdit, IconEye, IconFile, IconSearch, IconTrash } from "./icons";

type Filter = "all" | "published" | "draft" | "featured";

export default function PostsTable() {
  const [list, setList] = useState<BlogListItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [category, setCategory] = useState("");
  const [q, setQ] = useState("");
  const [confirmId, setConfirmId] = useState<string | null>(null); // 2-step delete
  const [busyId, setBusyId] = useState<string | null>(null);
  const [toast, showToast] = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const res = await api<{ data: BlogListItem[] }>("/api/admin/blogs?limit=500");
      setList(res.data);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load posts");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  // auto-cancel the delete confirmation
  useEffect(() => {
    if (!confirmId) return;
    const t = setTimeout(() => setConfirmId(null), 4000);
    return () => clearTimeout(t);
  }, [confirmId]);

  const categories = useMemo(
    () => [...new Set(list.map((p) => p.category).filter((c): c is string => !!c))].sort(),
    [list],
  );

  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return list.filter(
      (p) =>
        (filter === "all" ||
          (filter === "published" && p.published) ||
          (filter === "draft" && !p.published) ||
          (filter === "featured" && p.featured)) &&
        (!category || p.category === category) &&
        (!s || p.title.toLowerCase().includes(s) || p.slug.includes(s)),
    );
  }, [list, filter, category, q]);

  const remove = async (p: BlogListItem) => {
    if (confirmId !== p.id) return setConfirmId(p.id);
    setConfirmId(null);
    setBusyId(p.id);
    try {
      await api(`/api/admin/blogs/${p.id}`, { method: "DELETE" });
      setList((l) => l.filter((x) => x.id !== p.id));
      showToast("Post deleted");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Delete failed", "error");
    } finally {
      setBusyId(null);
    }
  };

  const togglePublish = async (p: BlogListItem) => {
    setBusyId(p.id);
    try {
      const res = await api<{ data: BlogListItem }>(`/api/admin/blogs/${p.id}`, {
        method: "PATCH",
        body: JSON.stringify({ published: !p.published }),
      });
      setList((l) => l.map((x) => (x.id === p.id ? { ...x, ...res.data } : x)));
      showToast(res.data.published ? "Post published" : "Moved to drafts");
    } catch (e) {
      showToast(e instanceof Error ? e.message : "Update failed", "error");
    } finally {
      setBusyId(null);
    }
  };

  const DeleteBtn = ({ p }: { p: BlogListItem }) => (
    <button
      type="button"
      onClick={() => remove(p)}
      disabled={busyId === p.id}
      aria-label={confirmId === p.id ? "Confirm delete" : "Delete"}
      className={cn(
        confirmId === p.id
          ? "inline-flex h-9 items-center rounded-lg bg-red-600 px-3 text-xs font-semibold text-white"
          : btn.iconDanger,
      )}
    >
      {confirmId === p.id ? "Confirm?" : <IconTrash />}
    </button>
  );

  return (
    <Card>
      {/* Toolbar */}
      <div className="flex flex-col gap-3 border-b border-slate-100 p-4 xl:flex-row xl:items-center">
        <Tabs<Filter>
          value={filter}
          onChange={setFilter}
          items={[
            { value: "all", label: "All", count: list.length },
            { value: "published", label: "Published", count: list.filter((p) => p.published).length },
            { value: "draft", label: "Drafts", count: list.filter((p) => !p.published).length },
            { value: "featured", label: "Featured", count: list.filter((p) => p.featured).length },
          ]}
        />
        <div className="flex flex-1 flex-col gap-3 sm:flex-row xl:justify-end">
          <label className="relative min-w-0 flex-1 xl:max-w-xs">
            <IconSearch className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-slate-400" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by title…"
              className={`${field} pl-10`}
            />
          </label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className={`${field} sm:w-48`}>
            <option value="">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <SkeletonRows rows={6} />
      ) : error ? (
        <ErrorBox message={error} onRetry={load} />
      ) : rows.length === 0 ? (
        list.length === 0 ? (
          <Empty icon={<IconFile />} title="No posts yet" desc="Click “New post” to write your first article." />
        ) : (
          <Empty icon={<IconFile />} title="No posts found" desc="Try a different filter or search term." />
        )
      ) : (
        <>
          {/* Desktop / tablet: table */}
          <div className="hidden overflow-x-auto md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50/80 text-[11px] font-semibold tracking-[0.08em] text-slate-500 uppercase">
                <tr>
                  <th className="px-5 py-3">Post</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Date</th>
                  <th className="px-3 py-3 text-right">Views</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {rows.map((p) => (
                  <tr
                    key={p.id}
                    className={cn("group transition hover:bg-slate-50/70", busyId === p.id && "opacity-60")}
                  >
                    <td className="max-w-[440px] px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <PostThumb title={p.title} cover={p.cover_image} />
                        <div className="min-w-0">
                          <Link
                            href={`/admin/posts/${p.id}`}
                            className="block truncate font-semibold hover:text-accent"
                          >
                            {p.title}
                          </Link>
                          <p className="flex items-center gap-2 truncate text-xs text-slate-400">
                            /blog/{p.slug}
                            {p.featured && <FeaturedBadge />}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3.5">
                      <CategoryBadge category={p.category} />
                    </td>
                    <td className="px-3 py-3.5">
                      <button
                        type="button"
                        onClick={() => togglePublish(p)}
                        disabled={busyId === p.id}
                        title={p.published ? "Click to unpublish" : "Click to publish"}
                        className="rounded-full transition hover:opacity-75"
                      >
                        <PostStatusBadge published={p.published} />
                      </button>
                    </td>
                    <td className="px-3 py-3.5 whitespace-nowrap text-slate-500">{formatDate(p.created_at)}</td>
                    <td className="px-3 py-3.5 text-right text-slate-500 tabular-nums">
                      {(p.views_count ?? 0).toLocaleString("en-IN")}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1">
                        {p.published && (
                          <a
                            href={`/blog/${p.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="View on site"
                            className={btn.icon}
                          >
                            <IconEye />
                          </a>
                        )}
                        <Link href={`/admin/posts/${p.id}`} aria-label="Edit" className={btn.icon}>
                          <IconEdit />
                        </Link>
                        <DeleteBtn p={p} />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <ul className="divide-y divide-slate-100 md:hidden">
            {rows.map((p) => (
              <li key={p.id} className={cn("flex gap-3 p-4", busyId === p.id && "opacity-60")}>
                <PostThumb title={p.title} cover={p.cover_image} />
                <div className="min-w-0 flex-1">
                  <Link href={`/admin/posts/${p.id}`} className="line-clamp-2 font-semibold">
                    {p.title}
                  </Link>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <PostStatusBadge published={p.published} />
                    {p.featured && <FeaturedBadge />}
                    <span className="text-xs text-slate-400">{formatDate(p.created_at)}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <Link href={`/admin/posts/${p.id}`} aria-label="Edit" className={btn.icon}>
                    <IconEdit />
                  </Link>
                  <DeleteBtn p={p} />
                </div>
              </li>
            ))}
          </ul>
        </>
      )}

      {!loading && !error && (
        <div className="border-t border-slate-100 px-5 py-3 text-xs text-slate-500">
          Showing {rows.length} of {list.length} posts
        </div>
      )}

      <Toast toast={toast} />
    </Card>
  );
}
