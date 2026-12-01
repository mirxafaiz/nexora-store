"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { Heart, Menu, User, X } from "lucide-react";
import Logo from "./Logo";
import { categories } from "@/data/categories";
import { companyLinks, mainNav } from "@/data/navigation";

// Hamburger button + slide-in menu, shown on phones and tablets only.
export default function MobileMenu() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const close = () => setOpen(false);

  // The menu panel is placed directly inside <body> (a "portal") once the page has loaded.
  // Reason: the header uses a blur effect, and CSS then keeps "fixed" children inside the
  // header box, so the menu got squeezed into the header instead of covering the screen.
  useEffect(() => setMounted(true), []);

  // While the menu is open: stop the page behind it from scrolling,
  // and let the Escape key close it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const links = [...mainNav, ...companyLinks.filter((l) => l.href === "/contact")];

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="grid h-10 w-10 place-items-center rounded-full text-ink transition-colors hover:bg-alabaster"
      >
        <Menu size={22} strokeWidth={1.75} />
      </button>

      {mounted && createPortal(
        <div
          id="mobile-menu"
          inert={!open}
          className={`fixed inset-0 z-50 transition-opacity duration-200 motion-reduce:transition-none ${
            open ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {/* Dark overlay: clicking it closes the menu */}
          <div className="absolute inset-0 bg-ink/50" onClick={close} aria-hidden="true" />

          <nav
            aria-label="Mobile menu"
            className={`absolute inset-y-0 left-0 flex w-[85%] max-w-sm flex-col overflow-y-auto bg-white p-6 transition-transform duration-200 motion-reduce:transition-none ${
              open ? "translate-x-0" : "-translate-x-full"
            }`}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={close}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center rounded-full hover:bg-alabaster"
              >
                <X size={22} strokeWidth={1.75} />
              </button>
            </div>

            <ul className="mt-8 space-y-1 text-lg font-semibold">
              {links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} onClick={close} className="block rounded-xl px-3 py-3 hover:bg-alabaster">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>

            <p className="mt-8 px-3 text-xs font-semibold uppercase tracking-widest text-ship-gray">
              Categories
            </p>
            <ul className="mt-2 space-y-1">
              {categories.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/category/${category.slug}`}
                    onClick={close}
                    className="block rounded-xl px-3 py-2.5 font-medium text-ship-gray hover:bg-alabaster hover:text-ink"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
              <Link
                href="/account"
                onClick={close}
                className="flex items-center justify-center gap-2 rounded-full bg-ink py-3 text-sm font-semibold text-white"
              >
                <User size={18} strokeWidth={1.75} aria-hidden="true" /> Account
              </Link>
              <Link
                href="/wishlist"
                onClick={close}
                className="flex items-center justify-center gap-2 rounded-full border border-ink/15 py-3 text-sm font-semibold"
              >
                <Heart size={18} strokeWidth={1.75} aria-hidden="true" /> Wishlist
              </Link>
            </div>
          </nav>
        </div>,
        document.body,
      )}
    </>
  );
}
