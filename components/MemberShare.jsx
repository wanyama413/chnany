"use client";
import { useState, useEffect, useRef } from "react";

export function MemberShare({ member }) {
  const [expanded, setExpanded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [source, setSource] = useState("");
  const root = useRef(null);
  useEffect(() => {
    setSource(encodeURIComponent(location.href));
    function close(e) {
      if (e.key === "Escape" || !root.current?.contains(e.target))
        setExpanded(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, []);
  if (!source) return <div />;
  const title = encodeURIComponent(member + " | CHNANJ");
  const choices = [
    [
      "Facebook",
      "fab fa-facebook-f",
      "#4267b2",
      "https://www.facebook.com/sharer/sharer.php?u=" + source,
    ],
    [
      "X",
      "fab fa-twitter",
      "#000",
      "https://twitter.com/intent/tweet?url=" + source + "&text=" + title,
    ],
    [
      "Email",
      "fa fa-envelope",
      "#7d7d7d",
      "mailto:?subject=" + title + "&body=" + source,
    ],
    [
      "LinkedIn",
      "fab fa-linkedin-in",
      "#0077b5",
      "https://www.linkedin.com/sharing/share-offsite/?url=" + source,
    ],
    [
      "WhatsApp",
      "fab fa-whatsapp",
      "#25d366",
      "https://api.whatsapp.com/send?text=" + title + "%20" + source,
    ],
  ];
  function network([label, icon, color, href], desktop = false) {
    return (
      <a
        key={label}
        href={href}
        title={label}
        aria-label={label}
        className={desktop ? "desktop-share" : undefined}
        style={{ backgroundColor: color }}
        target="_blank"
        rel="noopener noreferrer"
      >
        <i className={icon} />
      </a>
    );
  }
  return (
    <div className="member-sharing position-relative" ref={root}>
      {choices.slice(0, 4).map((n, i) => network(n, i < 2))}
      <button
        type="button"
        aria-label="More sharing options"
        aria-expanded={expanded}
        style={{ backgroundColor: "#95d03a" }}
        onClick={() => setExpanded(!expanded)}
      >
        <i className="fa fa-share-alt" />
      </button>
      {expanded && (
        <div className="more-networks">
          {[0, 1, 4].map((i) => network(choices[i]))}
          <button
            type="button"
            title={copied ? "Copied" : "Copy link"}
            aria-label="Copy link"
            style={{ backgroundColor: "#536878" }}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(location.href);
                setCopied(true);
              } catch {
                window.prompt("Copy link", location.href);
              }
            }}
          >
            <i className={copied ? "fa fa-check" : "fa fa-link"} />
          </button>
        </div>
      )}
    </div>
  );
}
