"use client";

import React from "react";
import { Quote, Sparkles, Code2, GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section id="story" className="py-16 sm:py-20 bg-gradient-to-b from-soft-beige to-warm-ivory border-t border-forest-green/5">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-green/10 text-xs font-semibold text-forest-green mb-4"
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Student Spotlight</span>
          </motion.div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-deep-charcoal">
            Why I Built Resume Sage
          </h2>
        </div>

        {/* Handcrafted Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-8 sm:p-10 rounded-3xl border border-forest-green/10 shadow-sm relative overflow-hidden"
        >
          {/* Decorative quote icon */}
          <Quote className="absolute -top-6 -right-6 w-32 h-32 text-forest-green/5 pointer-events-none transform rotate-18" />
          
          <div className="flex flex-col sm:flex-row items-center gap-6 sm:gap-10">
            {/* Bio Box */}
            <div className="flex flex-col items-center shrink-0">
              <div className="relative mb-3">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-forest-green to-soft-mint flex items-center justify-center text-warm-ivory font-serif text-2xl font-bold shadow-md">
                  BT
                </div>
                <div className="absolute -bottom-1 -right-1 bg-white border border-forest-green/10 p-1.5 rounded-xl text-forest-green">
                  <Code2 className="w-3.5 h-3.5" />
                </div>
              </div>
              <h3 className="font-serif font-bold text-base text-deep-charcoal">
                Bhamini Tiwari
              </h3>
              <p className="text-[11px] font-bold text-deep-charcoal/50 uppercase tracking-widest mt-0.5">
                {"CS Engineer '26"}
              </p>
            </div>

            {/* Story Content */}
            <div className="space-y-4 text-center sm:text-left flex-1">
              <p className="text-sm sm:text-base text-deep-charcoal/80 leading-relaxed font-medium">
                {`"As a Computer Science student applying for internships, I often questioned why qualified candidates were filtered out before interviews. I realized that many capable students struggle because they don't understand how Applicant Tracking Systems evaluate resumes."`}
              </p>
              <p className="text-sm sm:text-base text-deep-charcoal/80 leading-relaxed font-medium">
                {`"Resume Sage was built to bridge that gap. I wanted to design a handcrafted, premium utility that does all processing client-side to keep your data secure, while showing you exactly how recruiters see your credentials. I hope it helps you land that dream role!"`}
              </p>
              
              <div className="pt-2 flex flex-wrap justify-center sm:justify-start gap-3 text-xs text-deep-charcoal/60">
                <span className="flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-forest-green" /> 100% Client-Side Extraction
                </span>
                <span>•</span>
                <span>No Data Leaves Your Device</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
