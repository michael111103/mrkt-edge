"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Dock, DockIcon } from "./magicui/dock";

export function SiteHeader() {
  const [hamburgerMenuIsOpen, setHamburgerMenuIsOpen] = useState(false);

  useEffect(() => {
    const html = document.querySelector("html");
    if (html) html.classList.toggle("overflow-hidden", hamburgerMenuIsOpen);
  }, [hamburgerMenuIsOpen]);

  return (
    <header className="fixed z-50 w-full flex items-center justify-between h-40 px-12 animate-fade-in border-b backdrop-blur-[12px] [--animation-delay:600ms]">
      <Link
        className="text-lg bg-clip-text flex items-center bg-gradient-to-br from-white from-30% to-white/40"
        href="/"
      >
        MRKT
      </Link>

      <div className="flex-grow flex justify-center">
        <Dock direction="middle" className="space-x-8">
          <DockIcon>
            <div>Users</div>
          </DockIcon>
          <DockIcon>
            <div>Features</div>
          </DockIcon>
          <DockIcon>
            <div>Tools</div>
          </DockIcon>
          <DockIcon>
            <div>About</div>
          </DockIcon>
        </Dock>
      </div>

      <Link
        className="text-lg bg-clip-text flex items-center bg-gradient-to-br from-white from-30% to-white/40"
        href="/"
      >
        Unlock MRKT
      </Link>
    </header>
  );
}
