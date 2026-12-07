"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { signOut } from "@/lib/auth-actions";
import Container from "./Container";
import Logo from "./Logo";

const PUBLIC_LINKS = [
  { href: "/stages", label: "Stages" },
  { href: "/before-you-sign", label: "Free checklist" },
  { href: "/guides", label: "Guides" },
  { href: "/pricing", label: "Pricing" },
  { href: "/about", label: "About" },
];

const MEMBER_LINKS = [
  { href: "/dashboard", label: "My build" },
  { href: "/stages", label: "Stages" },
  { href: "/contract", label: "Contract" },
  { href: "/schedule", label: "Schedule" },
  { href: "/diary", label: "Photos" },
  { href: "/selections", label: "Selections" },
  { href: "/payments", label: "Payments" },
  { href: "/changes", label: "Changes" },
  { href: "/account", label: "Account" },
];

/** Remove offline copies of member pages when someone logs out on a shared device. */
function clearOfflineCopies() {
  try {
    caches?.keys().then((keys) => keys.forEach((key) => caches.delete(key)));
  } catch {}
}

export default function Header({ user }) {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState(null);
  const open = openPath === pathname;
  const closeRef = useRef(null);
  const links = user ? MEMBER_LINKS : PUBLIC_LINKS;

  useEffect(() => {
    if (!open) return undefined;
    function onKey(event) {
      if (event.key === "Escape") setOpenPath(null);
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  function isCurrent(href) {
    if (href.includes("#")) return false;
    return pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-line bg-ink-soft/90 backdrop-blur" aria-hidden={open || undefined}>
        <Container className="flex h-16 items-center justify-between gap-4">
          <Logo href={user ? "/dashboard" : "/"} />
          <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isCurrent(link.href) ? "page" : undefined}
                className={`rounded-md px-2.5 py-2 text-sm font-medium lg:px-3 ${
                  isCurrent(link.href) ? "bg-panel text-cream" : "text-cream-dim hover:bg-panel hover:text-cream"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            {user ? (
              <form action={signOut} onSubmit={clearOfflineCopies}>
                <button type="submit" className="rounded-md px-3 py-2 text-sm font-medium text-cream-dim hover:bg-panel hover:text-cream">
                  Log out
                </button>
              </form>
            ) : (
              <>
                <Link href="/login" className="rounded-md px-3 py-2 text-sm font-medium text-cream-dim hover:bg-panel hover:text-cream">
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex h-10 items-center rounded-lg bg-gold px-4 text-sm font-semibold text-white shadow-sm hover:bg-gold-bright"
                >
                  Start free
                </Link>
              </>
            )}
          </div>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-cream lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? <X className="h-5 w-5" aria-hidden /> : <Menu className="h-5 w-5" aria-hidden />}
          </button>
        </Container>
      </header>
      {open ? (
        <div className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-ink-soft lg:hidden">
          <div className="flex h-16 items-center justify-between border-b border-line px-5">
            <div onClick={() => setOpenPath(null)}>
              <Logo />
            </div>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-cream"
              onClick={() => setOpenPath(null)}
            >
              <span className="sr-only">Close menu</span>
              <X className="h-5 w-5" aria-hidden />
            </button>
          </div>
          <nav id="mobile-nav" aria-label="Mobile" className="flex flex-col px-5 pt-4">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpenPath(null)}
                className="border-b border-line py-4 text-lg font-semibold text-cream"
              >
                {link.label}
              </Link>
            ))}
            {user ? (
              <form action={signOut} className="mt-8" onSubmit={clearOfflineCopies}>
                <button type="submit" className="flex h-12 w-full items-center justify-center rounded-lg border border-line text-sm font-medium text-cream">
                  Log out
                </button>
              </form>
            ) : (
              <div className="mt-8 grid gap-3">
                <Link
                  href="/signup"
                  onClick={() => setOpenPath(null)}
                  className="flex h-12 items-center justify-center rounded-lg bg-gold text-sm font-semibold text-white"
                >
                  Start free
                </Link>
                <Link
                  href="/login"
                  onClick={() => setOpenPath(null)}
                  className="flex h-12 items-center justify-center rounded-lg border border-line text-sm font-medium text-cream"
                >
                  Log in
                </Link>
              </div>
            )}
          </nav>
        </div>
      ) : null}
    </>
  );
}
