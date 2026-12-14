import { NextResponse } from "next/server";
import { jsonError, requireAdmin } from "@/lib/auth";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { BLOG_BUCKET } from "@/lib/env";

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const TYPES: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/gif": "gif",
};

/**
 * POST /api/admin/upload  (multipart/form-data, field "file")
 * → { url } public URL in the Supabase "blog-images" bucket
 */
export async function POST(req: Request) {
  const { res } = await requireAdmin();
  if (res) return res;

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return jsonError("No file received");

  const ext = TYPES[file.type];
  if (!ext) return jsonError("Only JPG, PNG, WEBP, AVIF or GIF images are allowed");
  if (file.size > MAX_BYTES) return jsonError("Image is larger than 5 MB");

  const path = `blogs/${new Date().toISOString().slice(0, 7)}/${crypto.randomUUID()}.${ext}`;
  const storage = supabaseAdmin().storage.from(BLOG_BUCKET);

  const { error } = await storage.upload(path, await file.arrayBuffer(), {
    contentType: file.type,
    cacheControl: "31536000",
    upsert: false,
  });
  if (error) {
    const hint = /bucket/i.test(error.message) ? " — run supabase/schema.sql to create the bucket" : "";
    return jsonError(`Upload failed: ${error.message}${hint}`, 500);
  }

  const { data } = storage.getPublicUrl(path);
  return NextResponse.json({ url: data.publicUrl, path }, { status: 201 });
}
