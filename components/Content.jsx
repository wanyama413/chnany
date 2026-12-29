import { Fragment } from "react";
import { MemberShare } from "./MemberShare";
const elements = {
  paragraph: "p",
  group: "div",
  break: "br",
  bold: "b",
  strong: "strong",
  italic: "i",
  underline: "u",
  run: "span",
  link: "a",
  font: "font",
  image: "img",
  embed: "iframe",
  list: "ul",
  numbered: "ol",
  item: "li",
  divider: "hr",
  heading: "h2",
  subheading: "h4",
  caption: "h6",
};
function RichText({ blocks }) {
  return blocks.map((block, i) => {
    if (typeof block === "string") return block;
    const {
      kind,
      content,
      style,
      className,
      href,
      target,
      src,
      alt,
      title,
      width,
      height,
      color,
      size,
      face,
      allowFullScreen,
      allow,
      frameBorder,
      start,
      dir,
    } = block;
    const Tag = elements[kind];
    if (!Tag || !Object.hasOwn(elements, kind)) return null;
    const common = { style, className, title, dir };
    const children = content ? <RichText blocks={content} /> : null;
    if (kind === "image")
      return (
        <img
          key={i}
          {...common}
          src={src}
          alt={alt || ""}
          width={width}
          height={height}
        />
      );
    if (kind === "embed")
      return /^https:\/\//.test(src) ? (
        <iframe
          key={i}
          {...common}
          src={src}
          width={width}
          height={height}
          allow={allow}
          allowFullScreen={allowFullScreen}
          frameBorder={frameBorder}
        />
      ) : null;
    if (kind === "link")
      return (
        <a
          key={i}
          {...common}
          href={href}
          target={target}
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    if (kind === "font")
      return (
        <font key={i} {...common} color={color} face={face} size={size}>
          {children}
        </font>
      );
    return (
      <Tag key={i} {...common} start={start}>
        {children}
      </Tag>
    );
  });
}
export function Profile({ member: m }) {
  return (
    <div className="dz-card style-1 blog-single mb-1">
      {m.image && (
        <div className="dz-media dz-media-image">
          <img src={m.image} alt={m.name} />
        </div>
      )}
      <div className="w-100 blog-single-content">
        <div className="dz-info">
          <div className="dz-meta">
            <ul>
              <li className="post-date">
                <i className="las la-calendar" /> {m.date}
              </li>{" "}
              <li className="post-author">
                <a href="/member-directory">
                  <i className="las la-user" /> By {m.name}
                </a>
              </li>
            </ul>
          </div>
          <h2 className="dz-title">{m.name}</h2>
          <p className="blog-excerpt fs-5">{m.position}</p>
          <RichText blocks={m.blocks} />
        </div>
        <div className="dz-share-post m-t30">
          <div className="dz-social-icon">
            <h6 className="title">Share:</h6>
            <MemberShare member={m.name} />
          </div>
        </div>
      </div>
    </div>
  );
}
export function Directory({ entries }) {
  return entries.map((m) => (
    <div key={m.id} className="col-12 col-lg-3 col-md-4 col-sm-12">
      <div className="dz-team style-1 team-listing-item text-center mb-4">
        <div className="dz-media">
          {m.image && " ) "}
          <a href={m.id}>
            {m.image ? (
              <img src={m.image} alt={m.name} />
            ) : (
              <span>{m.initials}</span>
            )}
          </a>
          <ul className="team-social">
            {m.links.map((l, i) => (
              <li key={i} className={l.type}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={l.type}
                  aria-label={l.type}
                >
                  <i className={l.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="dz-content">
          <h3 className="dz-name">
            <a href={m.id}>{m.name}</a>
          </h3>
          <h6 className="dz-position text-primary">{m.position}</h6>
        </div>
      </div>
    </div>
  ));
}
export function Resources({ items }) {
  return items.map((item) => (
    <div
      key={item.title}
      className="col-lg-4 col-md-6 col-sm-12 services-items"
    >
      <div className="icon-bx-wraper style-7 text-center m-lg-b30">
        <div className="icon-media">
          <img src={item.image} alt={item.title} width="215" height="215" />
        </div>
        <div className="icon-content">
          <h4 className="dlab-title">{item.title}</h4>
          <p style={{ whiteSpace: "pre-line" }}>{item.text}</p>
          <a
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary rounded-xl gradient"
          >
            <span>Read More</span>
          </a>
        </div>
      </div>
    </div>
  ));
}
function SearchBox({ query }) {
  return (
    <div className="widget">
      <div className="search-bx">
        <form action="/search" role="search" method="get">
          <div className="input-group">
            <div className="input-group-prepend">
              <span className="input-group-text">
                <i className="la la-search" />
              </span>
            </div>
            <input
              name="s"
              className="form-control"
              placeholder="Search.."
              aria-label="Search"
              defaultValue={query}
            />
            <span className="input-group-btn">
              <button
                type="submit"
                aria-label="Search posts"
                className="btn btn-primary"
              >
                <i className="la la-long-arrow-right" />
              </button>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
export function Sidebar({ items }) {
  return (
    <div className="side-bar p-l15 m-b0 sticky-top">
      <SearchBox />
      <RecentPosts items={items} />
    </div>
  );
}
export function SearchResults({ items, query }) {
  return (
    <>
      <SearchBox query={query} />
      <div className="row loadmore-content">
        {items.length ? (
          items.map((p) => (
            <div key={p.url} className="col-lg-12 m-b30">
              <div className="dlab-blog style-1 bg-white m-b50">
                <div className="dlab-media dlab-img-effect zoom">
                  <a href={p.url}>
                    <img src={p.image} alt="Blog Image" />
                  </a>
                </div>
                <div className="dlab-info">
                  <h4 className="dlab-title">
                    <a href={p.url}>{p.title}</a>
                  </h4>
                  <p>{p.summary}</p>
                  <div className="dlab-meta meta-bottom">
                    <ul>
                      <li className="post-date">
                        <i className="flaticon-clock m-r10" />
                        {p.date}
                      </li>
                      <li className="post-author">
                        <i className="flaticon-user m-r10" />
                        By <a> {p.author || "CHNANJ"}</a>
                      </li>
                      <li className="post-comment">
                        <a>
                          <i className="flaticon-speech-bubble" />
                          <span>0</span>
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No results found.</p>
        )}
      </div>
    </>
  );
}
function Byline({ post: p, detail }) {
  return (
    <div className={detail ? "dlab-meta border-0 py-0 mb-2" : "dlab-meta mb-0"}>
      <ul>
        <li className="post-date">
          {detail && <i className="flaticon-clock m-r10" />}
          {p.date}
        </li>
        <li className="post-author">
          <i
            className={detail ? "flaticon-user m-r10" : "las la-user-circle"}
          />
          {p.author}{" "}
          {p.website && (
            <a
              className="author-website"
              href={p.website}
              target="_blank"
              rel="noopener noreferrer"
            >
              {p.website}
            </a>
          )}
        </li>
      </ul>
    </div>
  );
}
function BlogCard({ post: p }) {
  return (
    <div className="dlab-blog style-2 m-b50">
      <div className="dlab-media rounded-md">
        <a href={p.url}>
          <img src={p.image} alt="Blog Image" />
        </a>
      </div>
      <div className="dlab-info">
        <h4 className="title">
          <a href={p.url}>{p.title}</a>
        </h4>
        <p>{p.summary}</p>
        <Byline post={p} />
      </div>
    </div>
  );
}
export function Listing({ items, page }) {
  const count = Math.ceil(items.length / 50);
  return (
    <>
      {items.slice((page - 1) * 50, page * 50).map((p) => (
        <div key={p.url} className="col-lg-6">
          <BlogCard post={p} />
        </div>
      ))}
      <div className="col-lg-12 m-b40">
        <nav>
          <ul className="pagination text-center p-t20">
            {Array.from({ length: count + 2 }, (_, i) => {
              let label = i === 0 ? "Prev" : i > count ? "Next" : null,
                n = label ? (i ? page + 1 : page - 1) : i,
                disabled = n < 1 || n > count;
              return (
                <li
                  key={i}
                  className={"page-item" + (disabled ? " disabled" : "")}
                >
                  <a
                    className={
                      "page-link " +
                      (label?.toLowerCase() || (n === page ? "active" : ""))
                    }
                    href={
                      disabled || n === page ? undefined : "/blog?page=" + n
                    }
                  >
                    {label || <span>{i}</span>}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </>
  );
}
function Share({ post, compact }) {
  let link = encodeURIComponent(
      (process.env.NEXT_PUBLIC_SITE_URL || "https://www.chnanj.vercel.app") +
        (post.url || post.id),
    ),
    title = encodeURIComponent(post.name || post.title);
  let networks = [
    [
      "Facebook",
      "facebook-f",
      "https://www.facebook.com/sharer/sharer.php?u=" + link,
    ],
    [
      "X (Twitter)",
      "twitter",
      "https://twitter.com/intent/tweet?url=" + link + "&text=" + title,
    ],
    [
      "LinkedIn",
      "linkedin-in",
      "https://www.linkedin.com/sharing/share-offsite/?url=" + link,
    ],
    [
      "WhatsApp",
      "whatsapp",
      "https://api.whatsapp.com/send?text=" + title + "%20" + link,
    ],
  ];
  return compact ? (
    <li className="post-share">
      <i className="flaticon-share" />
      <ul>
        {networks.map(([name, icon, url]) => (
          <li key={name}>
            <a
              title={name}
              href={url}
              target="_blank"
              rel="noopener"
              className={"site-button-link fab fa-" + icon}
            />
          </li>
        ))}
      </ul>
    </li>
  ) : (
    <div className="dlab-social-icon primary-light post-networks">
      {networks.map(([name, icon, url], i) => (
        <Fragment key={name}>
          {i > 0 ? " " : null}
          <a title={name} href={url} target="_blank" rel="noopener">
            <i className={"fab fa-" + icon} />
          </a>
        </Fragment>
      ))}
    </div>
  );
}
function Related({ post: p }) {
  return (
    <div className="col-lg-6 m-b30">
      <div className="dlab-blog style-1 bg-white m-b30">
        <div className="dlab-media">
          <a href={p.url}>
            <img src={p.image} alt="Blog Image" />
          </a>
        </div>
        <div className="dlab-info">
          <h5 className="dz-title">
            <a href={p.url}>{p.title}</a>
          </h5>
          <p className="m-b0">{p.summary}</p>
          <div className="dlab-meta meta-bottom">
            <ul>
              <li className="post-date">
                <i className="flaticon-clock m-r10" />
                <a>{p.date}</a>
              </li>
              <li className="post-author">
                <i className="las la-user" /> By CHNANJ
              </li>
              <Share post={p} compact />
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
export function Article({ post: p }) {
  return (
    <>
      <div className="dlab-blog blog-single style-1 sidebar">
        <div className="dlab-media rounded-md shadow">
          <img src={p.image} alt="Blog Image" />
        </div>
        <div className="dlab-info">
          <Byline post={p} detail />
          <h1 className="dlab-title mb-0">{p.name}</h1>
        </div>
        <div
          className={
            "blog-content-body" +
            (p.typography === "newsletter" ? " newsletter" : "")
          }
        >
          <RichText blocks={p.blocks} />
        </div>
        <div />
        <div className="blog-card-info style-1 no-bdr">
          <div className="dlab-meta meta-bottom border-top">
            <Share post={p} />
          </div>
        </div>
      </div>
      <div className="row extra-blog style-1">
        <div className="col-lg-12">
          <h4 className="blog-title">Related Blog</h4>
          <div className="row">
            {p.related.map((item) => (
              <Related post={item} key={item.url} />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

export function RecentPosts({ items }) {
  return (
    <div className="widget recent-posts-entry">
      <h6 className="widget-title">
        <span>Recent Posts</span>
      </h6>
      <div className="widget-post-bx">
        {items.map((p) => (
          <div key={p.url} className="widget-post clearfix">
            <div className="dz-media">
              <img width="92" height="61" src={p.image} alt="Blog Image" />
            </div>
            <div className="dz-info">
              <h6 className="title">
                <a href={p.url}>{p.name}</a>
              </h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
