"use client";

import React from "react";
import { Mail, ExternalLink } from "lucide-react";

// Inline Custom SVG for Github Icon (since Lucide v1+ does not ship brand icons)
function GithubIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

// Inline Custom SVG for Linkedin Icon (since Lucide v1+ does not ship brand icons)
function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-deep-charcoal text-warm-ivory py-12 px-6 border-t border-forest-green/20">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
        
        {/* Profile Card */}
        <div className="text-center md:text-left space-y-3 max-w-sm">
          <div className="font-serif text-2xl font-bold tracking-tight">
            Resume <span className="text-sage-green">Sage</span>
          </div>
          <p className="text-xs text-warm-ivory/60 leading-relaxed font-sans">
            Final-year Computer Science Engineer helping students build better careers. Optimize your resume for Applicant Tracking Systems client-side.
          </p>
          <div className="text-xs text-warm-ivory/40">
            Designed and developed by <span className="text-warm-ivory/80 font-bold">Bhamini Tiwari</span>
          </div>
        </div>

        {/* Contact and Links */}
        <div className="flex flex-col items-center md:items-start space-y-4 text-sm">
          <span className="text-xs font-bold text-warm-ivory/30 uppercase tracking-widest">
            Get In Touch
          </span>
          <div className="flex flex-col items-center md:items-start gap-2 text-warm-ivory/70">
            <a
              href="mailto:bhaminitiwari665@gmail.com"
              className="flex items-center gap-2 hover:text-sage-green transition-colors text-xs font-semibold"
            >
              <Mail className="w-4 h-4 text-sage-green" />
              <span>bhaminitiwari665@gmail.com</span>
            </a>
            
            <div className="flex items-center gap-4 mt-2">
              <a
                href="https://github.com/Bhamini04"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sage-green transition-colors p-1.5 rounded-lg bg-white/5"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com/in/bhaminitiwari04/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-sage-green transition-colors p-1.5 rounded-lg bg-white/5"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Required CTA */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <span className="text-xs font-bold text-warm-ivory/30 uppercase tracking-widest">
            Sponsor
          </span>
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-6 py-3.5 bg-forest-green hover:bg-sage-green text-warm-ivory hover:text-deep-charcoal text-xs font-bold uppercase tracking-wider rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5"
          >
            <span>Built for Digital Heroes</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-warm-ivory/40 gap-4">
        <span>© 2026 Resume Sage. All rights reserved.</span>
        <span>Made with ❤️ for recruiters and candidates alike.</span>
      </div>
    </footer>
  );
}
