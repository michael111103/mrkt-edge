"use client";

import Link from "next/link";
import { Instagram, Menu, Twitter, X } from "lucide-react";
import { useState } from "react";
import { redirectToAuth } from "@/lib/utils";
import posthog from "posthog-js";

const navigation = [
  {
    name: "Features",
    href: "#features",
  },

  {
    name: "Pricing",
    href: "#pricing",
  },
  {
    name: "FAQ",
    href: "#faq",
  },
  {
    name: "Contact",
    href: "#contact",
  },
  {
    name: "Blogs",
    href: "/blog",
  },
  {
    name: "What's New",
    href: "/updates",
  },
];

export function SiteHeaderV2({
  onNavigate,
}: {
  onNavigate?: (href: string) => void;
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (item: { href: string }) => {
    posthog.capture("nav_clicked", {
      href: item.href,
      variant: posthog.get_property("homepage_variant"),
    });
    if (item.href.startsWith("#")) {
      if (onNavigate) {
        onNavigate(item.href);
      } else {
        const element = document.querySelector(item.href);
        if (element) {
          element.scrollIntoView({ behavior: "smooth" });
        }
      }
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="fixed z-50 w-full border-b border-white/10 backdrop-blur-xl bg-black/20 [--animation-delay:600ms]">
        <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between h-16">
          <Link
            className="text-2xl bg-clip-text flex items-center bg-gradient-to-br from-white from-30% to-white/40"
            href="/"
          >
            MRKT
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navigation.map((item) =>
              item.href.startsWith("#") ? (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-md font-medium text-white/70 hover:text-white transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item);
                  }}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  href={item.href}
                  className="text-md font-medium text-white/70 hover:text-white transition-colors"
                  onClick={() => {
                    posthog.capture("nav_clicked", {
                      href: item.href,
                      variant: posthog.get_property("homepage_variant"),
                    });
                  }}
                >
                  {item.name === "What's New" ? <>{item.name} 🚀</> : item.name}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-4">
            <button
              className="text-sm font-medium px-4 py-2 bg-black border border-white/20 rounded-md hover:bg-white/10 transition-all text-white"
              onClick={() => redirectToAuth({ cta: "header_sign_in_clicked" })}
            >
              Sign In
            </button>

            <button
              className="text-sm font-medium px-4 py-2 bg-gradient-to-r from-violet-600 to-indigo-600 rounded-md hover:from-violet-500 hover:to-indigo-500 transition-all"
              onClick={() => redirectToAuth({ cta: "header_cta" })}
            >
              Unlock MRKT
            </button>

            {/* Mobile menu button */}
            <button
              type="button"
              className="md:hidden text-white inline-flex items-center justify-center"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation menu */}
        {mobileMenuOpen && (
          <div className="md:hidden">
            <div className="px-4 py-3 space-y-1 bg-black/80 backdrop-blur-xl border-t border-white/10">
              {navigation.map((item) => (
                <div key={item.name} className="py-2">
                  {item.href.startsWith("#") ? (
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick(item);
                      }}
                      className="block text-base font-medium text-white hover:text-white/70 transition-colors"
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="block text-base font-medium text-white hover:text-white/70 transition-colors"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {item.name === "What's New" ? (
                        <>{item.name} 🚀</>
                      ) : (
                        item.name
                      )}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
