import { NextResponse } from "next/server";
import { isConfigured, storeImage } from "@/app/locations/_data/db";
import { slugify } from "@/app/locations/_data/helpers";
import { isAdmin } from "../auth";

const MAX = 4 * 1024 * 1024; // the admin screen shrinks photos before sending, so this is plenty

/** Reads the real file type from its first bytes, so a renamed file cannot get through. */
function imageType(b: Uint8Array) {
  const text = (from: number, to: number) => String.fromCharCode(...b.slice(from, to));
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (b[0] === 0x89 && text(1, 4) === "PNG") return { ext: "png", mime: "image/png" };
  if (text(0, 4) === "RIFF" && text(8, 12) === "WEBP") return { ext: "webp", mime: "image/webp" };
  return null;
}

const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request) {
  if (!(await isAdmin(req))) return fail("Admin access needed.", 401);
  if (!isConfigured()) return fail("Supabase is not connected. Set SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.", 503);

  const form = await req.formData().catch(() => null);
  const file = form?.get("file");
  if (!(file instanceof File)) return fail("Choose a photo to upload.", 400);
  if (file.size > MAX) return fail("This photo is too large. Use one under 4 MB.", 400);

  const bytes = new Uint8Array(await file.arrayBuffer());
  const type = imageType(bytes);
  if (!type) return fail("Use a JPG, PNG or WebP photo.", 400);

  const name = slugify(String(form?.get("name") ?? "")).slice(0, 60) || "photo";
  try {
    return NextResponse.json({ url: await storeImage(`${name}-${crypto.randomUUID().slice(0, 8)}.${type.ext}`, bytes, type.mime) });
  } catch (e) {
    console.error("location photo:", e);
    return fail("Could not upload the photo. Check the server log.", 500);
  }
}
