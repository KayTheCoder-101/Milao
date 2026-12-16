import Link from "next/link";
import { LogoMark } from "./icons";

export function Wordmark({ className = "text-[22px]", light = false }: { className?: string; light?: boolean }) {
  return (
    <span className={`display ${light ? "text-white" : "text-ink"} ${className}`}>
      Mil<span className="text-chilli">ao</span>
    </span>
  );
}

export function Logo({ size = "md", compact = false }: { size?: "md" | "lg"; compact?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Milao home">
      <LogoMark className={size === "lg" ? "size-[34px]" : "size-[30px]"} />
      <Wordmark className={`${size === "lg" ? "text-[25px]" : "text-[22px]"} ${compact ? "hidden sm:inline" : ""}`} />
    </Link>
  );
}
