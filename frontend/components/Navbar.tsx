"use client";

import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between p-4 px-8 border-b border-neutral-200 dark:border-neutral-800 bg-white/50 dark:bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <Link href="/" className="text-2xl font-bold tracking-tighter bg-gradient-to-r from-purple-500 to-indigo-500 bg-clip-text text-transparent">
        ChordVibe
      </Link>
      
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <Link href="/login" className="px-4 py-2 rounded-lg bg-neutral-100 dark:bg-neutral-900 font-medium hover:opacity-80 transition">
          Login
        </Link>
        <Link href="/signup" className="px-4 py-2 rounded-lg bg-purple-600 text-white font-medium hover:bg-purple-700 transition shadow-lg shadow-purple-500/30">
          Sign Up
        </Link>
      </div>
    </nav>
  );
}
