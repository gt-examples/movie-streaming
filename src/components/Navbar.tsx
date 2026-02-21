"use client";

import Link from "next/link";
import { T } from "gt-next";
import { useGT } from "gt-next/client";
import GitHubIcon from "./GitHubIcon";
import LocaleSelector from "./LocaleSelector";
import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const gt = useGT();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#141414]/95 backdrop-blur border-b border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-8">
            <Link href="/" className="text-[#E50914] font-bold text-xl tracking-tight">
              StreamFlix
            </Link>
            <div className="hidden md:flex items-center gap-6">
              <T>
                <Link href="/" className="text-neutral-300 hover:text-white text-sm transition-colors">
                  Home
                </Link>
              </T>
              <T>
                <Link href="/browse" className="text-neutral-300 hover:text-white text-sm transition-colors">
                  Browse
                </Link>
              </T>
              <T>
                <Link href="/my-list" className="text-neutral-300 hover:text-white text-sm transition-colors">
                  My List
                </Link>
              </T>
              <T>
                <Link href="/search" className="text-neutral-300 hover:text-white text-sm transition-colors">
                  Search
                </Link>
              </T>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <LocaleSelector />
            <GitHubIcon />
            <button
              className="md:hidden text-neutral-300 hover:text-white"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={gt("Menu")}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? (
                  <path d="M6 6l12 12M6 18L18 6" />
                ) : (
                  <path d="M3 6h18M3 12h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>
      {menuOpen && (
        <div className="md:hidden bg-[#141414] border-t border-neutral-800 px-4 py-4 space-y-3">
          <T>
            <Link href="/" className="block text-neutral-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>
              Home
            </Link>
            <Link href="/browse" className="block text-neutral-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>
              Browse
            </Link>
            <Link href="/my-list" className="block text-neutral-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>
              My List
            </Link>
            <Link href="/search" className="block text-neutral-300 hover:text-white text-sm" onClick={() => setMenuOpen(false)}>
              Search
            </Link>
          </T>
        </div>
      )}
    </nav>
  );
}
