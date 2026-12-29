"use client";
import previews from "../data/previews.json";
import "@fancyapps/ui/dist/fancybox/fancybox.css";
import { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { createClient } from "@supabase/supabase-js";

export function NewsSlider({ items }) {
  return (
    <Swiper
      className="swiper-container samar_post_slider_1"
      loop
      grabCursor
      speed={1000}
      spaceBetween={30}
      breakpoints={{ 992: { slidesPerView: 2 }, 1200: { slidesPerView: 3 } }}
    >
      {items.map((p) => (
        <SwiperSlide key={p.url}>
          <div className="item">
            <div className="dlab-blog style-2 m-b10">
              <div className="dlab-media rounded-md">
                <a href={p.url}>
                  <img src={p.image} width="370" height="266" alt={p.title} />
                </a>
              </div>
              <div className="dlab-info">
                <h4 className="dlab-title">
                  <a href={p.url}>{p.title}</a>
                </h4>
                <p className="m-b20">{p.summary}</p>
              </div>
            </div>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}

export function Gallery({ albums, events }) {
  const [expanded, setExpanded] = useState({});
  const visible = (a) =>
    a.photos.slice(0, expanded[a.id] ? undefined : a.limit);
  const pictures = albums.flatMap(visible);
  async function open(images, url) {
    const { Fancybox } =
      await import("@fancyapps/ui/dist/fancybox/fancybox.esm.js");
    Fancybox.show(
      images.map((src) => ({
        src,
        type: "image",
        thumbSrc: previews[src] || src,
      })),
      { startIndex: images.indexOf(url) },
    );
  }
  return (
    <>
      {albums.map((a) => (
        <section key={a.id} id={a.id} className="list-gallery">
          <div className="container">
            <div className="section-head style-1 text-center">
              <h6 className="sub-title text-primary m-b15" />
              <h2 className="title">{a.title}</h2>
            </div>
            <div className="row justify-content-center lightgallery">
              <div className="col-12 col-md-12">
                <div className="missio-gallery-wrap">
                  <div className="missio-gallery wow fadeInUp" style={a.grid}>
                    {visible(a).map((src) => (
                      <a
                        key={src}
                        href={src}
                        onClick={(e) => {
                          e.preventDefault();
                          open(pictures, src);
                        }}
                        className="w-100 w-full gallery-items d-block"
                      >
                        <img
                          data-photo={src}
                          src={src}
                          decoding="async"
                          alt={a.title}
                          width="370"
                          height="275"
                          loading="lazy"
                        />
                      </a>
                    ))}
                  </div>
                  {a.photos.length > a.limit && (
                    <div className="text-center gallery-load-more-wrap m-t20">
                      <button
                        className="btn btn-primary gallery-load-more-btn"
                        onClick={() =>
                          setExpanded({ ...expanded, [a.id]: !expanded[a.id] })
                        }
                      >
                        {expanded[a.id]
                          ? "View Less"
                          : "Load More (" +
                            (a.photos.length - a.limit) +
                            " Left)"}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      ))}
      <section
        id="gallery_list"
        className="gallery-section"
        style={{
          backgroundImage:
            "url(/themes/frontend/samar/images/background/bg17.png)",
          backgroundSize: "cover",
          backgroundPosition: "top center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container">
          <div className="section-head style-1 text-center">
            <h6 className="sub-title text-primary m-b15" />
            <h2 className="title" />
            <p />
          </div>
          <div className="clearfix">
            <div className="row lightgallery">
              {events.map(({ title, image }, i) => (
                <div
                  key={i}
                  className="card-container col-lg-4 col-md-4 col-sm-12 web_design wow fadeInUp"
                >
                  <div
                    className="dlab-box dlab-overlay-box style-2 box_1 m-b30 overlay-shine"
                    onClick={() =>
                      open(
                        events.map((x) => x.image),
                        image,
                      )
                    }
                  >
                    <div className="dlab-media dlab-img-overlay1 lightimg">
                      <img
                        loading="lazy"
                        src={image}
                        alt={title}
                        width="370"
                        height="275"
                      />
                    </div>
                    <div className="dlab-info">
                      <h5 className="title">
                        <a href={image} onClick={(e) => e.preventDefault()}>
                          {title}
                        </a>
                      </h5>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

let client;
function auth() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL,
    key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key)
    throw Error("Member access requires Supabase configuration.");
  client ??= createClient(url, key);
  return client.auth;
}
export function FormPanel({ mode, className, children }) {
  const [busy, setBusy] = useState(false),
    [message, setMessage] = useState(""),
    [ok, setOk] = useState(false);
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget,
      fields = Object.fromEntries(new FormData(form));
    setBusy(true);
    setMessage("");
    setOk(false);
    try {
      if (mode === "Contact" || mode === "SignIn") {
        const res = await fetch(
          mode === "Contact" ? "/api/contact" : "/api/login",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(fields),
          },
        );
        const result = await res.json();
        if (!res.ok) throw Error(result.error);
        if (mode === "SignIn") {
          let { error } = await auth().setSession(result);
          if (error) throw error;
          location.assign("/account");
          return;
        }
        setMessage("Your message has been sent.");
      } else if (mode === "Forgot") {
        const { error } = await auth().resetPasswordForEmail(fields.email, {
          redirectTo: location.origin + "/reset-password",
        });
        if (error) throw error;
        setMessage(
          "If your email is registered, check your inbox for a reset link.",
        );
      } else {
        const { error } = await auth().updateUser({
          password: fields.password,
        });
        if (error) throw error;
        setMessage("Password updated.");
      }
      setOk(true);
      form.reset();
    } catch (err) {
      setMessage(err.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <form
      className={className}
      method="post"
      onSubmit={submit}
      onInput={(e) => {
        if (e.target.name === "phone") {
          const digits = e.target.value.replace(/\D/g, "").slice(0, 10);
          e.target.value = digits.replace(
            /^(\d{3})(\d{1,3})(\d*)$/,
            (_, a, b, c) => "(" + a + ") " + b + (c ? "-" + c : ""),
          );
        }
      }}
    >
      {message && (
        <div
          role="status"
          className={"alert " + (ok ? "alert-success" : "alert-danger")}
        >
          {message}
        </div>
      )}
      <fieldset disabled={busy} style={{ display: "contents" }}>
        {children}
      </fieldset>
      {busy && <p role="status">Please wait...</p>}
    </form>
  );
}
export function Account({ reset }) {
  const [email, setEmail] = useState("");
  useEffect(() => {
    try {
      auth()
        .getUser()
        .then(({ data }) =>
          data.user ? setEmail(data.user.email) : location.replace("/signin"),
        );
    } catch {
      location.replace("/signin");
    }
  }, []);
  return (
    <section className="login-area pt-115 pb-120">
      <div className="container">
        <div className="box-card">
          <h2>{reset ? "Reset password" : "Member account"}</h2>
          {email &&
            (reset ? (
              <FormPanel mode="Reset">
                <label>
                  New password
                  <input
                    type="password"
                    name="password"
                    required
                    minLength={8}
                    className="form-control"
                  />
                </label>
                <button className="btn btn-primary">Save password</button>
              </FormPanel>
            ) : (
              <>
                <p>{email}</p>
                <button
                  className="btn btn-primary"
                  onClick={async () => {
                    await auth().signOut();
                    location.replace("/signin");
                  }}
                >
                  Sign out
                </button>
              </>
            ))}
        </div>
      </div>
    </section>
  );
}
