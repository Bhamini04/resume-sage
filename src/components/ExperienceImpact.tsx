"use client";

import React from "react";
import { TrendingUp, AlertCircle, Award } from "lucide-react";
import { motion } from "framer-motion";

interface ExperienceImpactProps {
  impact: {
    score: number;
    metricsFound: string[];
    rating: "High Impact" | "Moderate Impact" | "Low Impact";
    description: string;
  };
}

export default function ExperienceImpact({ impact }: ExperienceImpactProps) {
  const getRatingStyles = () => {
    switch (impact.rating) {
      case "High Impact":
        return {
          bg: "bg-forest-green/10 text-forest-green border-forest-green/20",
          progressColor: "bg-forest-green"
        };
      case "Moderate Impact":
        return {
          bg: "bg-muted-olive/15 text-muted-olive/90 border-muted-olive/20",
          progressColor: "bg-muted-olive"
        };
      case "Low Impact":
      default:
        return {
          bg: "bg-red-50 text-red-700 border-red-100",
          progressColor: "bg-red-600"
        };
    }
  };

  const styles = getRatingStyles();

  return (
    <div className="p-6 glass-panel rounded-3xl border border-forest-green/10 h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-serif text-lg font-bold text-deep-charcoal flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-forest-green" />
            Quantifiable Impact Analysis
          </h4>
          <span className={`px-3 py-1 rounded-full border text-xs font-semibold tracking-wide ${styles.bg}`}>
            {impact.rating}
          </span>
        </div>

        <p className="text-sm text-deep-charcoal/80 leading-relaxed mb-6">
          {impact.description}
        </p>

        {/* Progress bar */}
        <div className="mb-6">
          <div className="flex justify-between text-xs font-bold text-deep-charcoal/50 uppercase mb-2">
            <span>Impact Score</span>
            <span>{impact.score} / 100</span>
          </div>
          <div className="w-full h-2 rounded-full bg-soft-beige overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${impact.score}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
              className={`h-full ${styles.progressColor}`}
            />
          </div>
        </div>

        {/* Quantified Metrics List */}
        <div className="space-y-3 mb-6">
          <span className="text-xs font-bold text-deep-charcoal/40 uppercase tracking-widest block">
            Quantified Sentences Detected
          </span>

          {impact.metricsFound.length > 0 ? (
            <div className="space-y-2">
              {impact.metricsFound.map((metric, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-xl bg-white/40 border border-forest-green/5 text-xs text-deep-charcoal/80 leading-relaxed italic"
                >
                  <Award className="w-3.5 h-3.5 text-forest-green shrink-0 mt-0.5" />
                  <span>&quot;{metric}&quot;</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-start gap-2.5 p-3 rounded-xl bg-red-50/50 border border-red-100 text-xs text-red-800">
              <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
              <span>No quantifiable metrics detected in your bullet points. Resumes without numbers or metrics are often ranked lower by recruiters.</span>
            </div>
          )}
        </div>
      </div>

      {/* Suggestion block */}
      <div className="bg-soft-mint/20 border border-forest-green/10 rounded-2xl p-4 text-xs text-deep-charcoal/80 leading-relaxed">
        <span className="font-bold text-forest-green block mb-1">{"💡 Bhamini's Internship Tip:"}</span>
        {"Instead of writing "}<span className="italic">{`"Responsible for database operations,"`}</span>{" try writing: "}<span className="font-semibold text-deep-charcoal">{`"Optimized database indices, reducing API response times by 30% and supporting 5,000+ active users."`}</span>
      </div>
    </div>
  );
}
