import { notFound, permanentRedirect } from "next/navigation";
import { infoFor, contentFor, pathFor } from "../../lib/content";
import * as Pages from "../../components/Pages";
import { Account } from "../../components/Interactive";
const views = {
  home: Pages.Home,
  "about-us": Pages.About,
  "member-directory": Pages.Members,
  "become-a-member": Pages.Membership,
  "member-guidlines": Pages.Guidelines,
  resources: Pages.ResourcePage,
  gallery: Pages.Photos,
  "contact-us": Pages.Contact,
  blog: Pages.Blog,
  article: Pages.Post,
  profile: Pages.Member,
  signin: Pages.SignIn,
  "customer-forget-password": Pages.Forgot,
  search: Pages.Search,
};
export default async function Page({ params, searchParams }) {
  const requested = pathFor(await params);
  const path = requested.replace(/chnany/gi, "chnanj"),
    info = await infoFor(path);
  if (!info) notFound();
  if (requested !== path) {
    const qs = new URLSearchParams();
    for (const [key, value] of Object.entries(await searchParams))
      for (const part of [value].flat()) qs.append(key, part);
    permanentRedirect(path + (qs.size ? "?" + qs : ""));
  }
  if (info.type === "account")
    return <Account reset={path === "/reset-password"} />;
  const View = views[info.type];
  if (!View) notFound();
  const search = await searchParams,
    query = String(search.s || "")
      .trim()
      .slice(0, 200);
  const data = await contentFor(info, query);
  return <View data={data} page={search.page === "2" ? 2 : 1} query={query} />;
}
