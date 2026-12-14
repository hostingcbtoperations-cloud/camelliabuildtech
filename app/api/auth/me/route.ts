import { NextResponse } from "next/server";
import { getAdminUser } from "@/lib/auth";

// GET /api/auth/me → current admin (or 401)
export async function GET() {
  const user = await getAdminUser();
  if (!user) return NextResponse.json({ user: null }, { status: 401 });
  return NextResponse.json({ user: { id: user.id, email: user.email } });
}
