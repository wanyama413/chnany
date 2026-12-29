"use client";
import { useEffect } from "react";
export function Effects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.style.visibility = "visible";
          target.classList.add("animated");
          reveal.unobserve(target);
        }
      }),
    );
    document.querySelectorAll(".wow").forEach((el) => {
      el.style.animationDelay = el.dataset.wowDelay || "0s";
      el.style.animationDuration = el.dataset.wowDuration || "1s";
      if (!reduced && el.getBoundingClientRect().top >= innerHeight)
        el.style.visibility = "hidden";
      reveal.observe(el);
    });
    const hero = document.querySelector(".jarallax");
    function position() {
      if (hero) {
        hero.style.backgroundImage = 'url("' + hero.dataset.imgSrc + '")';
        hero.style.backgroundSize = "cover";
        if (reduced) {
          hero.style.backgroundPosition = "center";
          return;
        }
        hero.style.backgroundPosition =
          "center calc(50% + " +
          ((innerHeight - hero.offsetHeight) / 2 -
            hero.getBoundingClientRect().top) *
            0.4 +
          "px)";
      }
    }
    position();
    window.addEventListener("scroll", position);
    return () => {
      reveal.disconnect();
      window.removeEventListener("scroll", position);
    };
  }, []);
  return null;
}
