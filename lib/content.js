import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import metadata from "../data/metadata.json";
import articles from "../data/articles.json";
import profiles from "../data/profiles.json";
import collections from "../data/collections.json";
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
const db =
  url && key
    ? createClient(url, key, {
        auth: { persistSession: false, autoRefreshToken: false },
      })
    : null;
const read = cache(async (table, id) => {
  if (!db) {
    if (table === "site_collections") return collections[id];
    return (table === "articles" ? articles : profiles).find(
      (item) => item.id === id,
    );
  }
  const { error, data } = await db
    .from(table)
    .select("payload")
    .eq("id", id)
    .maybeSingle();
  if (error)
    throw Error(
      "Unable to load " +
        table +
        ". Check the Supabase schema, grants and environment.",
    );
  return data?.payload;
});
export function pathFor(params) {
  return "/" + (params.slug || []).join("/").replace(/%3A/gi, ":");
}
export const infoFor = cache(async (path) => {
  if (path.startsWith("/blog/")) return read("articles", path);
  if (path.startsWith("/member/")) return read("member_profiles", path);
  if (["/reset-password", "/account"].includes(path))
    return { ...metadata["/signin"], type: "account" };
  return metadata[path];
});
export async function contentFor(info, query) {
  const names =
    {
      home: ["slides"],
      gallery: ["albums", "events"],
      resources: ["resources"],
      "member-directory": ["directory"],
      article: ["latest"],
      blog: ["listings", "latest"],
      search: ["latest", "searchIndex"],
    }[info.type] || [];
  const data = {
    ...info,
    ...Object.fromEntries(
      await Promise.all(
        names.map(async (name) => [name, await read("site_collections", name)]),
      ),
    ),
  };
  if (info.type === "search") {
    const q = query.toLowerCase();
    data.results = data.searchIndex.filter((entry) => entry.text.includes(q));
  }
  return data;
}

export const recentPosts = () => read("site_collections", "recent");
