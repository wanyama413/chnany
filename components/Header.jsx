"use client";
import { Wordmark } from "./Wordmark";
import { useState, useEffect, useRef } from "react";
const links = [
  ["/", "Home"],
  ["/about-us", "About Us"],
  ["/member-directory", "Membership Directory"],
  ["/blog", "Blogs"],
  ["/gallery", "Gallery"],
  ["/resources", "Resources"],
  ["/contact-us", "Contact Us"],
];
export function Header({ home, activePath }) {
  const bar = useRef(null);
  const [open, setOpen] = useState(false),
    [sticky, setSticky] = useState(false),
    [up, setUp] = useState(false);
  useEffect(() => {
    const size = () => {
      if (!home && bar.current) {
        const height = bar.current.querySelector(".main-bar").offsetHeight;
        if (height > 0) bar.current.style.minHeight = height + "px";
      }
    };
    size();
    window.addEventListener("resize", size);
    const scroll = () => {
      setSticky(scrollY > 0);
      setUp(scrollY > 900);
    };
    const close = (e) => {
      if (
        e.key === "Escape" ||
        (e.type === "click" && !e.target.closest("header"))
      )
        setOpen(false);
    };
    scroll();
    addEventListener("scroll", scroll);
    addEventListener("click", close);
    addEventListener("keydown", close);
    return () => {
      window.removeEventListener("resize", size);
      removeEventListener("scroll", scroll);
      removeEventListener("click", close);
      removeEventListener("keydown", close);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle("screen-lock", open);
    return () => document.body.classList.remove("screen-lock");
  }, [open]);
  return (
    <>
      <header
        ref={bar}
        className={
          "site-header header mo-left text-black" +
          (home ? " header-transparent" : "")
        }
      >
        <div
          className={
            "sticky-header main-bar-wraper navbar-expand-lg" +
            (sticky ? " is-fixed" : "")
          }
        >
          <div className="main-bar clearfix ">
            <div className="container-fluid px-3 px-md-5 clearfix">
              <div className="logo-header logo-dark">
                <a href="/">
                  <Wordmark />
                </a>
              </div>
              <button
                onClick={() => setOpen(!open)}
                className={
                  "navbar-toggler navicon justify-content-end " +
                  (open ? "open" : "collapsed")
                }
                type="button"
                aria-controls="navbarNavDropdown"
                aria-expanded={open}
                aria-label="Toggle navigation"
              >
                <span />
                <span />
                <span />
              </button>
              <div
                className={
                  "header-nav navbar-collapse collapse justify-content-end" +
                  (open ? " show" : "")
                }
                id="navbarNavDropdown"
              >
                <div className="logo-header logo-dark">
                  <a href="/">
                    <Wordmark />
                  </a>
                </div>
                <ul className="nav navbar-nav">
                  {links.map(([url, title]) => (
                    <li
                      key={url}
                      className={activePath === url ? "active" : undefined}
                    >
                      <a
                        href={url}
                        title={title}
                        aria-current={activePath === url ? "page" : undefined}
                      >
                        <span>{title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
                <div className="dlab-social-icon">
                  <ul>
                    <li>
                      <a
                        target="_blank"
                        title="Facebook"
                        href="http://www.facebook.com"
                        className="site-button-link"
                      >
                        <i className="fab fa-facebook-f" />
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        title="Twitter"
                        href="http://www.twitter.com"
                        className="site-button-link"
                      >
                        <i className="fab fa-twitter" />
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        title="Whatsapp"
                        href="/"
                        className="site-button-link"
                      >
                        <i className="fab fa-whatsapp" />
                      </a>
                    </li>
                    <li>
                      <a
                        target="_blank"
                        title="Instagram"
                        href="https://www.instagram.com/"
                        className="site-button-link"
                      >
                        <i className="fab fa-instagram" />
                      </a>
                    </li>
                  </ul>
                </div>
                <div className="d-inline-flex align-items-center gap-1">
                  <div className="extra-nav">
                    <div className="extra-cell">
                      <a
                        href="/signin"
                        className="btn btn-primary gradient rounded-xl"
                      >
                        Member Login
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <button
        className="scroltop icon-up"
        type="button"
        aria-label="Back to top"
        tabIndex={up ? 0 : -1}
        style={{
          opacity: up ? 1 : 0,
          visibility: up ? "visible" : "hidden",
          display: "block",
          transition: "opacity 1s, visibility 1s",
        }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <i className="fa fa-arrow-up" />
      </button>
    </>
  );
}
