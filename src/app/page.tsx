"use client";

import React, { useState } from "react";
import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LoadingState from "@/components/LoadingState";
import Dashboard from "@/components/Dashboard";
import StorySection from "@/components/StorySection";
import Footer from "@/components/Footer";
import { ATSAnalysisResult } from "@/utils/atsEngine";
import { motion, AnimatePresence } from "framer-motion";

const UploadZone = dynamic(
() => import("@/components/UploadZone"),
{
ssr: false,
}
);

export default function Home() {
const [analysisResult, setAnalysisResult] =
useState<ATSAnalysisResult | null>(null);

const [isLoading, setIsLoading] = useState(false);
const [showResults, setShowResults] = useState(false);

const handleAnalysisStart = () => {
setIsLoading(true);
setAnalysisResult(null);
setShowResults(false);
};

const handleAnalysisSuccess = (result: ATSAnalysisResult) => {
setAnalysisResult(result);
};

const handleAnalysisFailure = (errorMessage: string) => {
console.error("Analysis failed:", errorMessage);
setIsLoading(false);
};

const handleLoadingComplete = () => {
setIsLoading(false);
setShowResults(true);


setTimeout(() => {
  const dashboard = document.getElementById(
    "results-dashboard"
  );

  if (dashboard) {
    dashboard.scrollIntoView({
      behavior: "smooth",
    });
  }
}, 100);


};

const handleReset = () => {
setAnalysisResult(null);
setShowResults(false);
setIsLoading(false);


setTimeout(() => {
  const uploadSec = document.getElementById(
    "analyzer-section"
  );

  if (uploadSec) {
    uploadSec.scrollIntoView({
      behavior: "smooth",
    });
  }
}, 100);


};

return ( <div className="flex-1 flex flex-col min-h-screen"> <Navbar />

```
  <main className="flex-1 flex flex-col">
    {!showResults && !isLoading && <Hero />}

    <section className="flex-1 max-w-6xl mx-auto w-full py-8 md:py-12">
      <AnimatePresence mode="wait">
        {!isLoading && !showResults && (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <UploadZone
              onAnalysisStart={handleAnalysisStart}
              onAnalysisSuccess={handleAnalysisSuccess}
              onAnalysisFailure={handleAnalysisFailure}
            />
          </motion.div>
        )}

        {isLoading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4 }}
          >
            <LoadingState
              onComplete={handleLoadingComplete}
            />
          </motion.div>
        )}

        {showResults && analysisResult && (
          <motion.div
            key="results"
            id="results-dashboard"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.7,
              ease: "easeOut",
            }}
          >
            <Dashboard
              result={analysisResult}
              onReset={handleReset}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>

    <StorySection />
  </main>

  <Footer />
</div>


);
}
