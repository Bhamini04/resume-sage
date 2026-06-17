"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Terminal,
  Code,
  PlusCircle,
  Users,
  Award,
  Link2,
  FolderGit,
  FileText,
  Scissors,
  List,
  TrendingUp,
  CheckCircle2,
  AlertTriangle
} from "lucide-react";

interface Recommendation {
  id: string;
  text: string;
  priority: "High" | "Medium" | "Low";
  category: "Keywords" | "Skills" | "Formatting" | "Readability" | "Impact";
  icon: string;
}

interface RecommendationsListProps {
  recommendations: Recommendation[];
}

export default function RecommendationsList({ recommendations }: RecommendationsListProps) {
  // Map string to Lucide icon components
  const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    "sparkles": Sparkles,
    "terminal": Terminal,
    "code": Code,
    "plus-circle": PlusCircle,
    "users": Users,
    "award": Award,
    "link": Link2,
    "folder": FolderGit,
    "file-text": FileText,
    "scissors": Scissors,
    "list": List,
    "trending-up": TrendingUp,
    "check-circle": CheckCircle2
  };

  const getPriorityBadgeStyles = (priority: "High" | "Medium" | "Low") => {
    switch (priority) {
      case "High":
        return "bg-red-50 text-red-700 border-red-200";
      case "Medium":
        return "bg-muted-olive/10 text-muted-olive/90 border-muted-olive/20";
      case "Low":
      default:
        return "bg-forest-green/10 text-forest-green border-forest-green/20";
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } }
  };

  return (
    <div className="p-6 glass-panel rounded-3xl border border-forest-green/10 h-full">
      <h4 className="font-serif text-lg font-bold text-deep-charcoal mb-4 flex items-center gap-2">
        <AlertTriangle className="w-5 h-5 text-forest-green" />
        Prioritized Recommendations
      </h4>

      <p className="text-xs text-deep-charcoal/60 mb-6">
        Address high-priority items first to make the biggest impact on your ATS indexability.
      </p>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-3"
      >
        {recommendations.map((rec) => {
          const IconComp = iconMap[rec.icon] || FileText;
          return (
            <motion.div
              variants={itemVariants}
              key={rec.id}
              className="flex items-start gap-4 p-4 rounded-2xl bg-white/40 border border-forest-green/5 hover:border-forest-green/20 transition-colors"
            >
              {/* Category Icon */}
              <div className="p-2.5 rounded-xl bg-forest-green/10 text-forest-green shrink-0 mt-0.5">
                <IconComp className="w-4.5 h-4.5" />
              </div>

              {/* Recommendation Details */}
              <div className="flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-deep-charcoal/50 uppercase tracking-widest">
                    {rec.category}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full border text-[10px] font-bold ${getPriorityBadgeStyles(rec.priority)}`}>
                    {rec.priority} Priority
                  </span>
                </div>
                
                <p className="text-sm text-deep-charcoal/90 leading-relaxed font-medium">
                  {rec.text}
                </p>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
