"use client";

import React from "react";
import { Sparkles, Terminal } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-forest-green/10 px-6 py-4">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="bg-forest-green text-warm-ivory p-2 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-serif text-xl font-bold tracking-tight text-deep-charcoal">
            Resume <span className="text-forest-green">Sage</span>
          </span>
        </div>
        
        <div className="flex items-center gap-4">
          <a
            href="#story"
            className="text-sm font-medium hover:text-forest-green transition-colors text-deep-charcoal/80"
          >
            Our Story
          </a>
          <span className="text-forest-green/20">|</span>
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-forest-green/5 border border-forest-green/10 text-xs font-medium text-forest-green">
            <Terminal className="w-3 h-3" />
            <span>By Bhamini Tiwari</span>
          </div>
        </div>
      </div>
    </header>
  );
}
