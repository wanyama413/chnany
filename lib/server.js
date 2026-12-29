import "server-only";
import { createClient } from "@supabase/supabase-js";
export function serverClient(secret = false) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    key = secret
      ? process.env.SUPABASE_SECRET_KEY
      : process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) throw Error("Supabase is not configured");
  return createClient(url, key, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
      detectSessionInUrl: false,
    },
  });
}
export const fail = (error, status = 400) =>
  Response.json(
    { error },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export async function input(req) {
  if (
    !req.headers.get("content-type")?.startsWith("application/json") ||
    Number(req.headers.get("content-length")) > 32000 ||
    req.headers.get("sec-fetch-site") === "cross-site"
  )
    return null;
  const raw = await req.text();
  return raw.length <= 32000 ? JSON.parse(raw) : null;
}
