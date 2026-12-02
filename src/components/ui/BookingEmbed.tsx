"use client";

import { useEffect, useRef } from "react";

/**
 * Cross-origin iframes swallow pointer events, so the custom cursor cannot
 * track the mouse inside them and would freeze at the iframe edge. While the
 * pointer is over the embed we hide the follower and show the native cursor.
 */
export default function BookingEmbed({ src, id }: { src: string; id: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    const enter = () => root.classList.add("over-embed");
    const leave = () => root.classList.remove("over-embed");
    el.addEventListener("mouseenter", enter);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mouseenter", enter);
      el.removeEventListener("mouseleave", leave);
      leave();
    };
  }, []);

  return (
    <div ref={ref} data-native-cursor-zone>
      <iframe
        src={src}
        style={{ width: "100%", height: "800px", border: "none", overflow: "hidden" }}
        scrolling="no"
        id={id}
        className="bg-transparent rounded-xl w-full"
      />
    </div>
  );
}
