"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SiteLogo } from "@/components/brand/site-logo";
import { navLinks } from "@/lib/nav";

export function SiteHeader() {
  const pathname = usePathname();
  return <HeaderNavigation key={pathname} pathname={pathname} />;
}

function HeaderNavigation({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const menu = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 960px)");
    const dismiss = () => setOpen(false);
    const outside = (e: Event) => {
      if (e.target instanceof Node && !header.current?.contains(e.target)) dismiss();
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        dismiss();
        menu.current?.focus();
      }
    };
    desktop.addEventListener("change", dismiss);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", dismiss);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <header className="cs-header" ref={header}>
      <div
        className="cs-wrap cs-nav"
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest("a")) setOpen(false);
        }}
      >
        <SiteLogo />
        <button
          type="button"
          className="cs-menu"
          ref={menu}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id={id} aria-label="Primary" data-open={open}>
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={
                (href === "/" ? pathname === "/" : pathname.startsWith(href)) ? "page" : undefined
              }
            >
              {label}
            </Link>
          ))}
          <Link href="/contact#inquiry" className="cs-btn cs-mobile-quote">
            Request a Quote <ArrowUpRight />
          </Link>
        </nav>
        <Link className="cs-btn cs-nav-quote" href="/contact#inquiry">
          Request a Quote <ArrowUpRight />
        </Link>
      </div>
    </header>
  );
}
