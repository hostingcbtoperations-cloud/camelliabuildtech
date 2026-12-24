import { createHash, timingSafeEqual } from "crypto";

/**
 * Decides who may change locations. Every request to this API goes through here.
 *
 * By default it checks a secret key (LOCATIONS_ADMIN_KEY in .env), which the admin
 * screen asks for. If the site's admin area already has a login check for API
 * routes, call that here instead and return true only for allowed admins.
 */
export async function isAdmin(req: Request): Promise<boolean> {
  const expected = process.env.LOCATIONS_ADMIN_KEY;
  if (!expected || expected.length < 20) return false; // not set up: nobody gets in
  const given = req.headers.get("x-locations-key") ?? "";
  const hash = (v: string) => createHash("sha256").update(v).digest();
  return timingSafeEqual(hash(given), hash(expected));
}
