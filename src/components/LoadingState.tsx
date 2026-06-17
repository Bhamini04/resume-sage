"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Loader2 } from "lucide-react";

interface LoadingStateProps {
  onComplete: () => void;
}

const LOADING_STAGES = [
  "Scanning resume sections...",
  "Identifying technical skills...",
  "Evaluating ATS compatibility...",
  "Preparing recommendations..."
];

export default function LoadingState({ onComplete }: LoadingStateProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Progress increment timer
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        // Increment progress by 1.5 to 3 at random intervals
        return prev + Math.floor(Math.random() * 3) + 2;
      });
    }, 80);

    return () => clearInterval(progressInterval);
  }, []);

  useEffect(() => {
    // Completion update based on progress
    if (progress >= 100) {
      const delay = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(delay);
    }
  }, [progress, onComplete]);

  const stageIndex = Math.min(
    LOADING_STAGES.length - 1,
    Math.floor((progress / 100) * LOADING_STAGES.length)
  );

  return (
    <div className="flex flex-col items-center justify-center p-12 glass-panel rounded-3xl max-w-lg mx-auto border border-forest-green/10 my-8 shadow-md">
      {/* Outer spinning ring and core logo */}
      <div className="relative mb-8 flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
          className="w-24 h-24 rounded-full border-4 border-soft-mint border-t-forest-green"
        />
        <div className="absolute bg-forest-green text-warm-ivory p-4 rounded-full">
          <Sparkles className="w-6 h-6 animate-pulse" />
        </div>
      </div>

      {/* Progress display */}
      <div className="w-full text-center">
        <h3 className="font-serif text-2xl font-bold text-deep-charcoal mb-2">
          Analyzing Your Resume
        </h3>

        {/* Dynamic stage message */}
        <div className="h-8 mb-6 overflow-hidden relative">
          <AnimatePresence mode="wait">
            <motion.p
              key={stageIndex}
              initial={{ y: 15, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -15, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-forest-green font-medium text-sm flex items-center justify-center gap-2"
            >
              <Loader2 className="w-4 h-4 animate-spin text-forest-green" />
              {LOADING_STAGES[stageIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Progress Bar Container */}
        <div className="w-full h-3 bg-soft-beige rounded-full overflow-hidden border border-forest-green/5 mb-2">
          <motion.div
            className="h-full bg-gradient-to-r from-forest-green via-sage-green to-soft-mint rounded-full"
            style={{ width: `${Math.min(100, progress)}%` }}
            transition={{ ease: "easeOut" }}
          />
        </div>
        
        <span className="text-xs font-semibold text-deep-charcoal/50">
          {Math.min(100, Math.round(progress))}% COMPLETE
        </span>
      </div>
    </div>
  );
}
