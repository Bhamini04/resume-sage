"use client";

import React from "react";
import { CheckCircle2, AlertCircle, Sparkles } from "lucide-react";
import { motion, Variants } from "framer-motion";

interface SkillsInsightsProps {
  skillsAnalysis: {
    techFound: string[];
    softFound: string[];
    missingSuggested: string[];
  };
}

export default function SkillsInsights({ skillsAnalysis }: SkillsInsightsProps) {
  const containerVariants: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const pillVariants: Variants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="p-6 glass-panel rounded-3xl border border-forest-green/10 h-full space-y-6">
      <h4 className="font-serif text-lg font-bold text-deep-charcoal flex items-center gap-2">
        <Sparkles className="w-5 h-5 text-forest-green" />
        Skills Analysis
      </h4>

      {/* Technical Skills Found */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-deep-charcoal/50 uppercase tracking-widest">
          <CheckCircle2 className="w-3.5 h-3.5 text-forest-green" />
          <span>Technical Skills Found ({skillsAnalysis.techFound.length})</span>
        </div>

        {skillsAnalysis.techFound.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-2"
          >
            {skillsAnalysis.techFound.map((skill) => (
              <motion.span
                variants={pillVariants}
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-forest-green text-warm-ivory text-xs font-semibold shadow-sm hover:scale-105 transition-transform"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        ) : (
          <p className="text-xs text-deep-charcoal/50 italic">No technical skills detected. Check spelling or formatting.</p>
        )}
      </div>

      {/* Soft Skills Found */}
      <div className="space-y-3">
        <div className="flex items-center gap-1.5 text-xs font-bold text-deep-charcoal/50 uppercase tracking-widest">
          <CheckCircle2 className="w-3.5 h-3.5 text-forest-green/80" />
          <span>Soft Skills Found ({skillsAnalysis.softFound.length})</span>
        </div>

        {skillsAnalysis.softFound.length > 0 ? (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-wrap gap-2"
          >
            {skillsAnalysis.softFound.map((skill) => (
              <motion.span
                variants={pillVariants}
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-sage-green text-deep-charcoal text-xs font-semibold shadow-sm hover:scale-105 transition-transform"
              >
                {skill}
              </motion.span>
            ))}
          </motion.div>
        ) : (
          <p className="text-xs text-deep-charcoal/50 italic">No collaborative skills detected. Try adding words like Teamwork or Problem Solving.</p>
        )}
      </div>

      {/* Missing Skills suggestions */}
      {skillsAnalysis.missingSuggested.length > 0 && (
        <div className="pt-4 border-t border-forest-green/5 space-y-3">
          <div className="flex items-center gap-1.5 text-xs font-bold text-deep-charcoal/50 uppercase tracking-widest">
            <AlertCircle className="w-3.5 h-3.5 text-muted-olive" />
            <span>Missing Skills Suggestions</span>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {skillsAnalysis.missingSuggested.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 rounded-xl bg-soft-mint text-deep-charcoal text-xs font-semibold border border-forest-green/10"
              >
                + {skill}
              </span>
            ))}
          </div>

          <p className="text-xs text-deep-charcoal/60 leading-relaxed italic mt-2">
            Consider highlighting {skillsAnalysis.missingSuggested.slice(0, 3).join(", ")} if you have experience using them.
          </p>
        </div>
      )}
    </div>
  );
}
