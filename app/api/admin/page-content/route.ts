import { NextResponse, type NextRequest } from "next/server";
import { cookies } from "next/headers";
import { revalidatePath, revalidateTag } from "next/cache";
import { createServerClient } from "@supabase/ssr";
import { isAllowedAdmin, SUPABASE_ANON_KEY, SUPABASE_URL } from "@/lib/env";
import { readVaaContentFresh, resetVaaContent, saveVaaContent } from "@/lib/page-content";
import { VAA_CACHE_TAG, VAA_PATH } from "@/lib/vaa-content";

/* -------------------------------------------------------------------------- */
/*  Admin API for editable page content                                       */
/*    GET    /api/admin/page-content  → current content (fresh from DB)       */
/*    POST   /api/admin/page-content  → save   body: { content }               */
/*    DELETE /api/admin/page-content  → reset to defaults                      */
/* -------------------------------------------------------------------------- */

export const dynamic = "force-dynamic";

async function isAdmin(): Promise<boolean> {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return false;
  const store = await cookies();
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return store.getAll();
      },
      setAll() {
        /* read-only here */
      },
    },
  });
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return !!user && isAllowedAdmin(user.email);
}

function refreshPublicPage() {
  (revalidateTag as (tag: string, profile?: string) => void)(VAA_CACHE_TAG, "max");
  revalidatePath(VAA_PATH);
}

const fail = (e: unknown, status = 500) =>
  NextResponse.json({ error: e instanceof Error ? e.message.slice(0, 300) : String(e) }, { status });

export async function GET() {
  if (!(await isAdmin())) return fail("Unauthorized", 401);
  try {
    return NextResponse.json(await readVaaContentFresh());
  } catch (e) {
    return fail(e);
  }
}

export async function POST(req: NextRequest) {
  if (!(await isAdmin())) return fail("Unauthorized", 401);
  try {
    const body = (await req.json()) as { content?: unknown };
    if (!body || typeof body.content !== "object") return fail("Missing content", 400);
    const content = await saveVaaContent(body.content);
    refreshPublicPage();
    return NextResponse.json({ ok: true, content });
  } catch (e) {
    return fail(e);
  }
}

export async function DELETE() {
  if (!(await isAdmin())) return fail("Unauthorized", 401);
  try {
    await resetVaaContent();
    refreshPublicPage();
    return NextResponse.json({ ok: true });
  } catch (e) {
    return fail(e);
  }
}
