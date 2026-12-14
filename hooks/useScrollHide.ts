"use client";

import { useEffect, useRef, useState } from "react";

/** Neeche scroll pe `true` (hide), upar scroll pe `false` (show). */
export function useScrollHide(offset = 120) {
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > offset && y > last.current);
      last.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [offset]);

  return hidden;
}
