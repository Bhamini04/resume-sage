"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface ScoreRingProps {
  score: number;
  category: "Excellent" | "Strong Resume" | "Needs Improvement" | "Requires Optimization";
}

export default function ScoreRing({ score, category }: ScoreRingProps) {
  const [animatedScore, setAnimatedScore] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = score;
    if (start === end) {
      const timeout = setTimeout(() => setAnimatedScore(end), 0);
      return () => clearTimeout(timeout);
    }

    const duration = 1.5; // seconds
    const intervalTime = 30; // ms
    const totalSteps = (duration * 1000) / intervalTime;
    const increment = (end - start) / totalSteps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setAnimatedScore(end);
        clearInterval(timer);
      } else {
        setAnimatedScore(Math.floor(start));
      }
    }, intervalTime);

    return () => clearInterval(timer);
  }, [score]);

  // Color mapping based on score category
  const getCategoryStyles = () => {
    switch (category) {
      case "Excellent":
        return {
          textColor: "text-forest-green",
          badgeColor: "bg-forest-green/10 text-forest-green border-forest-green/20",
          strokeColor: "#5E7A68"
        };
      case "Strong Resume":
        return {
          textColor: "text-forest-green/90",
          badgeColor: "bg-sage-green/15 text-forest-green border-sage-green/35",
          strokeColor: "#A8B59F"
        };
      case "Needs Improvement":
        return {
          textColor: "text-muted-olive",
          badgeColor: "bg-muted-olive/10 text-muted-olive/90 border-muted-olive/20",
          strokeColor: "#A9B388"
        };
      case "Requires Optimization":
        default:
        return {
          textColor: "text-red-700",
          badgeColor: "bg-red-50 text-red-700 border-red-100",
          strokeColor: "#EF4444"
        };
    }
  };

  const styles = getCategoryStyles();
  const radius = 80;
  const strokeWidth = 12;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (animatedScore / 100) * circumference;

  return (
    <div className="flex flex-col items-center justify-center p-8 glass-panel rounded-3xl border border-forest-green/10 shadow-sm relative overflow-hidden h-full">
      {/* Decorative organic blur background */}
      <div className="absolute -top-10 -right-10 w-24 h-24 rounded-full bg-soft-mint/20 filter blur-xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-24 h-24 rounded-full bg-sage-green/10 filter blur-xl pointer-events-none" />

      <h4 className="font-serif text-lg font-bold text-deep-charcoal/80 mb-6 uppercase tracking-wider text-center">
        Overall ATS Score
      </h4>

      {/* SVG Score Circle */}
      <div className="relative w-48 h-48 flex items-center justify-center mb-6">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 180 180">
          {/* Base track */}
          <circle
            cx="90"
            cy="90"
            r={radius}
            className="stroke-soft-beige"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress ring */}
          <motion.circle
            cx="90"
            cy="90"
            r={radius}
            stroke={styles.strokeColor}
            strokeWidth={strokeWidth}
            fill="transparent"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>

        {/* Floating animated numbers inside */}
        <div className="absolute flex flex-col items-center justify-center text-center">
          <motion.span 
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="font-serif text-5xl font-extrabold text-deep-charcoal tracking-tight"
          >
            {animatedScore}
          </motion.span>
          <span className="text-xs font-semibold text-deep-charcoal/40 uppercase tracking-widest mt-0.5">
            of 100
          </span>
        </div>
      </div>

      {/* Category Tag */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className={`px-6 py-2 rounded-full border text-sm font-semibold tracking-wide ${styles.badgeColor}`}
      >
        {category}
      </motion.div>
    </div>
  );
}
