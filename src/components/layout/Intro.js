"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export default function Intro() {
  const back = useRef(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro-active")) return;

    try {
      sessionStorage.setItem("ee-intro", "1");
    } catch {}

    const finish = () => {
      if (!html.classList.contains("intro-active")) return;
      html.classList.remove("intro-active");
      window.dispatchEvent(new Event("intro:done"));
    };

    // End when the last curtain finishes, with a safety timeout
    const el = back.current;
    const onEnd = (e) => e.animationName === "intro-up" && finish();
    el?.addEventListener("animationend", onEnd);
    const fallback = setTimeout(finish, 4000);

    return () => {
      el?.removeEventListener("animationend", onEnd);
      clearTimeout(fallback);
    };
  }, []);

  return (
    <div className="intro" aria-hidden="true">
      <div ref={back} className="intro__panel intro__panel--back" />
      <div className="intro__panel intro__panel--front">
        <div className="intro__inner">
          <Image src="/brand/logo-white.png" alt="" width={1349} height={207} priority className="intro__logo" />
          <span className="intro__line" />
        </div>
      </div>
    </div>
  );
}