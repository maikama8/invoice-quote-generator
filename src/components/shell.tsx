"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";

const LINKS = [
  { href: "/", label: "Overview" },
  { href: "/quotes", label: "Quotes" },
  { href: "/invoices", label: "Invoices" },
  { href: "/clients", label: "Clients" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/settings", label: "Settings" },
];

function active(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Shell({ children, meta }: { children: ReactNode; meta: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <div className="desk">
      <div className="sheet">
        <div className="margin-rule" aria-hidden="true" />
        <header className="masthead">
          <div>
            <Link href="/" className="wordmark">
              Daybook
            </Link>
            <div className="deck">{meta}</div>
          </div>
          <div className="masthead__side">
            <button type="button" className="link-btn" onClick={() => window.print()}>
              Print folio
            </button>
            <button
              type="button"
              className="link-btn book-nav-toggle"
              aria-expanded={open}
              aria-controls="book-index"
              onClick={() => setOpen((value) => !value)}
            >
              {open ? "Close index" : "Index"}
            </button>
          </div>
        </header>
        <nav id="book-index" className={open ? "book-nav is-open" : "book-nav"} aria-label="Book">
          {LINKS.map((link) => {
            const on = active(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className={on ? "book-nav__link is-on" : "book-nav__link"}
                aria-current={on ? "page" : undefined}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
        <main className="folio-body">{children}</main>
      </div>
    </div>
  );
}
