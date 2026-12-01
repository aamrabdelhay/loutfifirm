"use client";

import { useEffect, useRef } from "react";
import { mount } from "./flythrough";
import "./flythrough.css";

export type FlyContent = Record<string, unknown>;

/** Mounts the scroll-driven flythrough. On reduced motion, low-end devices, no CSS 3D or any error it
 *  removes html[data-lf] so the untouched legacy homepage (kept in the HTML) is shown instead. */
export function FlyHome({ content }: { content: FlyContent }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    let destroy: (() => void) | undefined;
    try {
      destroy = mount(el, content, {
        hideTop: true,
        onStatic: () => root.removeAttribute("data-lf"),
      });
      if (!el.classList.contains("lf-3d")) root.removeAttribute("data-lf");
    } catch {
      root.removeAttribute("data-lf");
    }
    return () => {
      try { destroy && destroy(); } catch {}
      root.removeAttribute("data-lf");
    };
  }, [content]);
  return <div ref={ref} aria-label="الصفحة الرئيسية" />;
}
