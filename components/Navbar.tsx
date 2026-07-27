"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { CloseIcon, InstagramIcon, MenuIcon } from "./icons";

const links = [
  { href: "#carta", label: "Carta" },
  { href: "#lugar", label: "El lugar" },
  { href: "#visitanos", label: "Visítanos" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const textColor = scrolled ? "text-ink" : "text-cream";

  return (
    <>
      <nav
        className={`fixed inset-x-0 top-0 z-[100] transition-colors duration-300 ${
          scrolled
            ? "border-b border-sand bg-cream/86 shadow-[0_1px_16px_rgba(28,25,23,0.06)] backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className="flex items-center gap-2.5">
            <Image
              src={scrolled ? "/images/logo-dark.png" : "/images/logo-cream.png"}
              alt="Café Barón"
              height={30}
              width={30}
              className="h-[30px] w-auto"
              priority
            />
            <span className={`font-serif text-lg font-semibold tracking-[0.2em] ${textColor}`}>
              CAFÉ BARÓN
            </span>
          </a>

          <div className="hidden items-center gap-8 min-[860px]:flex">
            {links.map((link) => (
              <a key={link.href} href={link.href} className={`text-[15px] ${textColor} hover:text-terracotta`}>
                {link.label}
              </a>
            ))}
            <a
              href={site.instagramUrl}
              target="_blank"
              rel="noopener"
              className={`inline-flex items-center gap-2 rounded-[9px] border px-4 py-2.5 text-sm font-medium transition-colors hover:border-terracotta hover:text-terracotta ${textColor} ${
                scrolled ? "border-ink/28" : "border-cream/55"
              }`}
            >
              <InstagramIcon className="h-4 w-4" />
              Síguenos en Instagram
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Menú"
            className={`p-2 min-[860px]:hidden ${textColor}`}
          >
            <MenuIcon />
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-[200] flex flex-col bg-cream p-6">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2.5">
              <Image src="/images/logo-dark.png" alt="" height={26} width={26} className="h-[26px] w-auto" />
              <span className="font-serif text-[19px] font-semibold tracking-[0.22em] text-ink">
                CAFÉ BARÓN
              </span>
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar"
              className="p-2 text-ink"
            >
              <CloseIcon />
            </button>
          </div>

          <div className="mt-12 flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-sand py-3 font-serif text-[34px] text-ink"
              >
                {link.label}
              </a>
            ))}
          </div>

          <a
            href={site.instagramUrl}
            target="_blank"
            rel="noopener"
            className="mt-auto inline-flex items-center justify-center gap-2.5 rounded-[10px] bg-ink p-4 text-base font-medium text-cream"
          >
            <InstagramIcon className="h-[18px] w-[18px]" />
            Síguenos en Instagram
          </a>
        </div>
      )}
    </>
  );
}
