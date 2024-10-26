"use client";

import Link from "next/link";
import { useState } from "react";
import NavBar from "./NavBar";

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);

  return (
    <header
      className={`fixed z-50 w-full flex items-center justify-between h-20 px-12 animate-fade-in border-b backdrop-blur-[12px] [--animation-delay:600ms] ${
        isScrolled ? "bg-black bg-opacity-50" : ""
      }`}
    >
      <Link
        className="text-lg bg-clip-text flex items-center bg-gradient-to-br from-white from-30% to-white/40"
        href="/"
      >
        MRKT
      </Link>
      {/* <div className="flex-grow flex justify-center">
        <NavBar navItems={["Features", "Partners", "Pricing", "Contact"]} />
      </div> */}
      <Link
        className="text-lg bg-clip-text flex items-center bg-gradient-to-br from-white from-30% to-white/40"
        href="https://tally.so/r/nrlRgl"
      >
        Unlock MRKT
      </Link>
    </header>
  );
}
