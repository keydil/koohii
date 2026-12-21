import React from "react";
import Link from "next/link";

interface SkewedButtonProps {
  href?: string;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
  size?: "md" | "sm";
}

export function SkewedButton({
  href,
  onClick,
  children,
  className = "",
  size = "md",
}: SkewedButtonProps) {
  const sizeClasses =
    size === "sm"
      ? "py-1.5 px-4 text-[13px] lg:text-[15px]"
      : "py-2.5 px-6 text-[15px] lg:text-[19px]";

  const baseClasses = [
    "inline-flex items-center justify-center gap-2 relative",
    sizeClasses,
    "before:content-[''] before:absolute before:inset-0 before:-skew-x-12",
    "before:bg-[#ff6002] hover:before:bg-[#ff7f33] focus-visible:before:bg-[#ff7f33]",
    "before:transition-colors before:duration-200",
    "transition-transform duration-200 ease-out hover:-translate-y-0.5 active:translate-y-0",
    "text-white font-semibold uppercase leading-[110%]",
    "tracking-[0.03em] lg:tracking-[0.04em] cursor-pointer select-none",
    className,
  ].join(" ");

  if (href) {
    if (href.startsWith("/") || href.startsWith("#")) {
      return (
        <Link href={href} className={baseClasses}>
          <span className="relative z-10">{children}</span>
        </Link>
      );
    }
    return (
      <a href={href} target="_blank" rel="noreferrer" className={baseClasses}>
        <span className="relative z-10">{children}</span>
      </a>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClasses}>
      <span className="relative z-10">{children}</span>
    </button>
  );
}
