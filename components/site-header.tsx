"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function SiteHeader() {
  const [hamburgerMenuIsOpen, setHamburgerMenuIsOpen] = useState(false);

  useEffect(() => {
    const html = document.querySelector("html");
    if (html) html.classList.toggle("overflow-hidden", hamburgerMenuIsOpen);
  }, [hamburgerMenuIsOpen]);

  return (
    <header className="fixed left-0 top-0 z-50 w-full flex h-[4.5rem] px-12 translate-y-[-1rem] animate-fade-in border-b opacity-0 backdrop-blur-[12px] [--animation-delay:600ms]">
      <Link
        className="text-lg bg-clip-text flex items-center bg-gradient-to-br from-white from-30%  to-white/40"
        href="/"
      >
        MRKT
      </Link>

      <div className="ml-auto flex h-full items-center">
        <Link
          className="text-lg bg-clip-text flex items-center bg-gradient-to-br from-white from-30%  to-white/40"
          href="/"
        >
          Unlock MRKT
        </Link>
      </div>
    </header>
  );
}
