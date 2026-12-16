import { useEffect, useRef, useState } from "react";
import type { ComponentPropsWithoutRef, CSSProperties, ElementType } from "react";

type RevealProps<T extends ElementType> = {
  /** Element or component to render. Defaults to a div. */
  as?: T;
  /** Delay in milliseconds, used to stagger siblings. */
  delay?: number;
} & Omit<ComponentPropsWithoutRef<T>, "as" | "delay">;

/**
 * Fades its element up the first time it scrolls into view.
 * The animation itself lives in styles.css under [data-reveal].
 */
export default function Reveal<T extends ElementType = "div">({
  as,
  delay = 0,
  style,
  ...props
}: RevealProps<T>) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Also reveal anything already scrolled past (restored scroll position).
        if (!entry.isIntersecting && entry.boundingClientRect.top > 0) return;
        setRevealed(true);
        observer.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      {...props}
      ref={ref}
      data-reveal=""
      data-revealed={revealed ? "" : undefined}
      style={{ "--reveal-delay": `${delay}ms`, ...style } as CSSProperties}
    />
  );
}
