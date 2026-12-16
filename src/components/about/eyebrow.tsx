import type { ReactNode } from "react";
import Reveal from "#/components/reveal";

export default function Eyebrow({
  children,
  className = "",
  tone = "light",
  onLoad = false,
}: {
  children: ReactNode;
  className?: string;
  tone?: "light" | "dark";
  /** Above the fold: animate on page load instead of on scroll. */
  onLoad?: boolean;
}) {
  const dark = tone === "dark";
  const Wrapper = onLoad ? "div" : Reveal;
  return (
    <Wrapper
      className={`flex items-center gap-2.5 font-montserrat ${onLoad ? "reveal-load" : ""} ${className}`}
    >
      <span className={`size-1.5 ${dark ? "bg-[#D5E6B8]" : "bg-[#197044]"}`}></span>
      <p
        className={`text-[11px] uppercase tracking-[1px] ${
          dark ? "text-[#D5E6B8]" : "text-[#197044]"
        }`}
      >
        {children}
      </p>
    </Wrapper>
  );
}