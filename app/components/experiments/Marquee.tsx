"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Marquee.module.css";

const names = ["OpenAI", "Apple", "Linear", "Vercel", "Astro"];

export default function Marquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!marqueeRef.current) return;

    const observer = new IntersectionObserver(([entry]) =>
      setIsVisible(entry.isIntersecting),
    );
    observer.observe(marqueeRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={marqueeRef}
      className={`${styles.marquee} ${isVisible ? "" : styles.paused}`}
    >
      {[false, true].map((isCopy) => (
        <ul
          key={String(isCopy)}
          aria-hidden={isCopy}
          className={`${styles.group} text-2xl font-semibold text-[#202020]`}
        >
          {names.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      ))}
    </div>
  );
}
