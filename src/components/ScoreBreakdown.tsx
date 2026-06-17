"use client";

import React from "react";
import { motion, Variants } from "framer-motion";
import { KeyRound, ListChecks, LayoutGrid, BookOpen } from "lucide-react";

interface BreakdownItem {
  score: number;
  max: number;
  status: "Good" | "Average" | "Needs Work";
  description: string;
}

interface ScoreBreakdownProps {
  breakdown: {
    keywords: BreakdownItem;
    skills: BreakdownItem;
    formatting: BreakdownItem;
    readability: BreakdownItem;
  };
}

export default function ScoreBreakdown({ breakdown }: ScoreBreakdownProps) {
  const categories = [
    {
      key: "keywords",
      title: "Keyword Optimization",
      data: breakdown.keywords,
      max: 30,
      icon: KeyRound,
      color: "bg-forest-green/10 text-forest-green"
    },
    {
      key: "skills",
      title: "Skills Detection",
      data: breakdown.skills,
      max: 30,
      icon: ListChecks,
      color: "bg-sage-green/10 text-forest-green"
    },
    {
      key: "formatting",
      title: "Formatting & Structure",
      data: breakdown.formatting,
      max: 20,
      icon: LayoutGrid,
      color: "bg-muted-olive/10 text-muted-olive"
    },
    {
      key: "readability",
      title: "Readability & Length",
      data: breakdown.readability,
      max: 20,
      icon: BookOpen,
      color: "bg-soft-mint/20 text-forest-green"
    }
  ];

  const getStatusBadge = (status: "Good" | "Average" | "Needs Work") => {
    switch (status) {
      case "Good":
        return "bg-forest-green/10 text-forest-green border-forest-green/20";
      case "Average":
        return "bg-muted-olive/10 text-muted-olive/90 border-muted-olive/20";
      case "Needs Work":
      default:
        return "bg-red-50 text-red-700 border-red-100";
    }
  };

  const container: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 sm:grid-cols-2 gap-4"
    >
      {categories.map((cat) => {
        const Icon = cat.icon;
        return (
          <motion.div
            key={cat.key}
            variants={item}
            whileHover={{ y: -4, boxShadow: "0 12px 40px 0 rgba(94, 122, 104, 0.08)" }}
            className="p-6 glass-panel rounded-2xl flex flex-col justify-between border border-forest-green/10 transition-all duration-300"
          >
            <div>
              {/* Header: Icon & Title & Score */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2.5 rounded-xl ${cat.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h5 className="font-serif font-bold text-base text-deep-charcoal">
                    {cat.title}
                  </h5>
                </div>
                
                <div className="text-right">
                  <span className="font-serif text-lg font-bold text-deep-charcoal">
                    {cat.data.score}
                  </span>
                  <span className="text-xs text-deep-charcoal/40 font-semibold uppercase">
                    /{cat.max}
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-sm text-deep-charcoal/70 leading-relaxed mb-4">
                {cat.data.description}
              </p>
            </div>

            {/* Status Badge */}
            <div className="flex justify-end mt-auto">
              <span className={`px-3 py-1 rounded-full border text-xs font-semibold tracking-wide ${getStatusBadge(cat.data.status)}`}>
                {cat.data.status}
              </span>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
