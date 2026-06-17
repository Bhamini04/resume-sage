"use client";

import React from "react";
import { Check } from "lucide-react";
import { motion } from "framer-motion";

interface ResumeStrengthsProps {
  strengths: string[];
}

export default function ResumeStrengths({ strengths }: ResumeStrengthsProps) {
  return (
    <div className="p-6 glass-panel rounded-3xl border border-forest-green/10 h-full">
      <h4 className="font-serif text-lg font-bold text-deep-charcoal mb-4 flex items-center gap-2">
        <span className="flex items-center justify-center bg-forest-green/10 text-forest-green p-1.5 rounded-lg">
          <Check className="w-4 h-4" />
        </span>
        Resume Strengths
      </h4>
      
      <ul className="space-y-3">
        {strengths.map((strength, idx) => (
          <motion.li
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            key={idx}
            className="flex items-start gap-3 text-sm text-deep-charcoal/80 leading-relaxed"
          >
            <div className="w-5 h-5 rounded-full bg-soft-mint flex items-center justify-center shrink-0 mt-0.5 text-forest-green">
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </div>
            <span>{strength}</span>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
