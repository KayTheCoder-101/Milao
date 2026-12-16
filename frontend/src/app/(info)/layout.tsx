import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SiteFooter } from "@/components/SiteFooter";

/** Simple public pages: Help, Terms. */
export default function InfoLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="mx-auto flex w-full max-w-[1100px] items-center justify-between gap-3 px-5 py-4 sm:px-6">
        <Logo />
        <nav className="flex gap-4 text-sm font-semibold" aria-label="Info">
          <Link href="/help">Help</Link><Link href="/terms">Terms</Link><Link href="/login" className="text-chilli-dark">Sign in</Link>
        </nav>
      </header>
      <div className="flex-1">{children}</div>
      <SiteFooter />
    </>
  );
}
