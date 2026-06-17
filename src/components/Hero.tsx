"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDown, FileSearch } from "lucide-react";

export default function Hero() {
  const handleScrollToUpload = () => {
    const uploadSection = document.getElementById("analyzer-section");
    if (uploadSection) {
      uploadSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full overflow-hidden py-16 sm:py-24 flex flex-col items-center justify-center border-b border-forest-green/5 bg-gradient-to-b from-warm-ivory to-soft-beige">
      {/* Background Organic Floating Gradients */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 sm:w-96 h-72 sm:h-96 rounded-full bg-soft-mint/30 filter blur-3xl animate-float-1" />
        <div className="absolute bottom-1/4 right-1/4 w-80 sm:w-[450px] h-80 sm:h-[450px] rounded-full bg-sage-green/20 filter blur-3xl animate-float-2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 sm:w-80 h-64 sm:h-80 rounded-full bg-muted-olive/15 filter blur-3xl animate-float-3" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Decorative Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-forest-green/10 border border-forest-green/15 text-xs font-semibold text-deep-charcoal tracking-wide mb-6 uppercase"
        >
          <FileSearch className="w-3.5 h-3.5 text-forest-green" />
          <span>ATS Resume Analyzer</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-deep-charcoal leading-[1.15] mb-6"
        >
          Resume <span className="text-forest-green italic">Sage</span>
        </motion.h1>

        {/* Tagline */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl sm:text-3xl font-serif text-forest-green font-medium mb-4"
        >
          {"\"Crafting resumes that open doors\""}
        </motion.h2>

        {/* Subtitle / Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-base sm:text-lg text-deep-charcoal/80 max-w-2xl leading-relaxed mb-8"
        >
          See your resume through the eyes of an ATS before recruiters do. Built by Bhamini Tiwari, a final-year CS Engineering student who understands the unique challenges of internship applications and entry-level career growth.
        </motion.p>

        {/* Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="w-full flex justify-center"
        >
          <button
            onClick={handleScrollToUpload}
            className="group relative inline-flex items-center gap-2 px-8 py-4 bg-forest-green hover:bg-deep-charcoal text-warm-ivory text-sm font-semibold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Analyze My Resume</span>
            <ArrowDown className="w-4 h-4 transition-transform group-hover:translate-y-1" />
          </button>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 1 }}
          className="mt-16 sm:mt-24 flex flex-col items-center gap-2 text-deep-charcoal/40 text-xs tracking-wider uppercase font-medium"
        >
          <span>Scroll to Upload</span>
          <div className="w-1.5 h-6 rounded-full bg-deep-charcoal/20 relative overflow-hidden">
            <div className="w-full h-2 rounded-full bg-forest-green absolute top-0 left-0 animate-bounce" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
