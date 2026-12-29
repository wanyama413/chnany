import { infoFor, pathFor } from "../../lib/content";
import { Header } from "../../components/Header";
import { Footer } from "../../components/Footer";
import { Effects } from "../../components/Effects";
const sheets = [
  "/members_assets/css/m-members.css",
  "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,200..800&display=swap",
  "/themes/clients/chnanj-samar/css/chnanj.min.css",
  "/themes/frontend/samar/css/skin/skin1.min.css",
  "/event_assets/front/css/dashboard.css",
  "/forum_assets/css/m-forum.css",
  "/base.css",
  "/site.css",
];
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const info = await infoFor(pathFor(await params));
  return {
    title: info?.title || "CHNANJ",
    description: info?.description,
    icons: { icon: "/favicon.ico" },
  };
}
export default async function Layout({ params, children }) {
  const info = await infoFor(pathFor(await params));
  const type = info?.type === "account" ? "signin" : info?.type;
  return (
    <html lang="en">
      <head>
        {[...sheets, ...(type ? ["/" + type + ".css"] : [])].map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body id="bg" className={info?.body}>
        <div className="page-wraper">
          <Header
            home={type === "home"}
            activePath={
              ["about-us", "gallery", "contact-us", "resources"].includes(type)
                ? "/" + type
                : undefined
            }
          />
          {children}
          <Footer />
        </div>
        <Effects />
      </body>
    </html>
  );
}
