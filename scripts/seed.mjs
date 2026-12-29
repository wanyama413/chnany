import { readFile, writeFile } from "node:fs/promises";
import { createClient } from "@supabase/supabase-js";
import assert from "node:assert/strict";
const read = async (file) =>
  JSON.parse(await readFile("data/" + file + ".json", "utf8"));
const [posts, profiles, collections] = await Promise.all(
  ["articles", "profiles", "collections"].map(read),
);
const entries = (items) =>
  items.map((payload) => ({ id: payload.id, payload }));
const tables = {
  articles: entries(posts),
  member_profiles: entries(profiles),
  site_collections: Object.entries(collections).map(([id, payload]) => ({
    id,
    payload,
  })),
};
for (const [table, rows] of Object.entries(tables)) {
  assert.equal(
    new Set(rows.map((r) => r.id)).size,
    rows.length,
    table + " contains duplicate identifiers",
  );
  assert.ok(rows.length);
  console.log(table, rows.length);
}
for (const p of [
  ...collections.listings,
  ...collections.slides,
  ...collections.latest,
])
  assert.ok(
    posts.some((x) => x.id === decodeURIComponent(p.url)),
    p.url,
  );
for (const m of collections.directory)
  assert.ok(
    profiles.some((x) => x.id === m.id),
    m.id,
  );
if (process.argv.includes("--check")) process.exit(0);
if (process.argv.includes("--sql")) {
  let sql = "begin;\n";
  const literal = (s) => "'" + s.replaceAll("'", "''") + "'";
  for (const [table, rows] of Object.entries(tables)) {
    sql +=
      "insert into public." +
      table +
      " (id,payload) values\n" +
      rows
        .map(
          ({ id, payload }) =>
            "(" +
            literal(id) +
            "," +
            literal(JSON.stringify(payload)) +
            "::jsonb)",
        )
        .join(",\n") +
      "\non conflict (id) do update set payload=excluded.payload;\n";
  }
  await writeFile("supabase/seed.sql", sql + "commit;\n");
  const schema = await readFile("supabase/schema.sql", "utf8");
  const seed = await readFile("supabase/seed.sql", "utf8");
  await writeFile("supabase/setup.sql", schema.trim() + "\n" + seed, "utf8");
  process.exit(0);
}
const {
  NEXT_PUBLIC_SUPABASE_URL: url,
  SUPABASE_SECRET_KEY: secret,
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: key,
} = process.env;
if (!url || !secret || !key)
  throw Error("Complete the three Supabase settings in .env before seeding.");
const options = { auth: { persistSession: false, autoRefreshToken: false } };
const admin = createClient(url, secret, options),
  reader = createClient(url, key, options);
for (const [table, rows] of Object.entries(tables)) {
  for (let i = 0; i < rows.length; i += 10) {
    const { error } = await admin
      .from(table)
      .upsert(rows.slice(i, i + 10), { onConflict: "id" });
    if (error) throw Error(table + ": " + error.message);
  }
  const { data, error } = await reader.from(table).select("id");
  if (error) throw error;
  assert.ok(
    rows.every((r) => data.some((x) => x.id === r.id)),
    table + " public read check failed",
  );
  console.log("Verified", table);
}
