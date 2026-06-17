"use client";

import React, { useState, useRef, DragEvent, ChangeEvent } from "react";
import { motion } from "framer-motion";
import { UploadCloud, FileWarning, CheckCircle, FileText } from "lucide-react";
import { extractTextFromPdf } from "@/utils/pdfExtractor";
import { analyzeResume, ATSAnalysisResult } from "@/utils/atsEngine";

interface UploadZoneProps {
  onAnalysisStart: () => void;
  onAnalysisSuccess: (result: ATSAnalysisResult) => void;
  onAnalysisFailure: (error: string) => void;
}

export default function UploadZone({
  onAnalysisStart,
  onAnalysisSuccess,
  onAnalysisFailure
}: UploadZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const validateAndProcessFile = async (file: File) => {
    setErrorMsg(null);
    setFileName(file.name);

    // Validate type (PDF only)
    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      setErrorMsg("Resume Sage only evaluates PDF resumes. Please upload a .pdf file.");
      setFileName(null);
      return;
    }

    // Validate size (max 5 MB)
    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      setErrorMsg("The file is too large. Resumes must be smaller than 5 MB.");
      setFileName(null);
      return;
    }

    if (file.size === 0) {
      setErrorMsg("The uploaded file appears to be empty. Please check your document.");
      setFileName(null);
      return;
    }

    try {
      setIsProcessing(true);
      onAnalysisStart();
      
      // Perform PDF extraction client-side
      const extractedText = await extractTextFromPdf(file);
      
      // Perform local ATS Analysis
      const analysisResult = analyzeResume(extractedText);
      
      // Wait a tiny bit to synchronize with loading state transitions
      setTimeout(() => {
        onAnalysisSuccess(analysisResult);
        setIsProcessing(false);
      }, 500);
      
    } catch (err: unknown) {
      console.error(err);
      const message = err instanceof Error ? err.message : "Failed to parse PDF file. Ensure the document is not password protected.";
      setErrorMsg(message);
      onAnalysisFailure(message);
      setFileName(null);
      setIsProcessing(false);
    }
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    if (isProcessing) return;
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (isProcessing) return;
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleBrowseClick = () => {
    if (isProcessing) return;
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full max-w-2xl mx-auto px-6 py-8" id="analyzer-section">
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept=".pdf"
        className="hidden"
      />

      <motion.div
        whileHover={isProcessing ? {} : { scale: 1.01 }}
        whileTap={isProcessing ? {} : { scale: 0.99 }}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleBrowseClick}
        className={`relative w-full p-10 sm:p-14 rounded-3xl border-2 border-dashed transition-all duration-300 cursor-pointer flex flex-col items-center justify-center text-center glass-panel ${
          isDragging
            ? "border-forest-green bg-soft-mint/10"
            : "border-sage-green/40 hover:border-forest-green hover:bg-forest-green/[0.02]"
        } ${isProcessing ? "opacity-50 pointer-events-none" : ""}`}
      >
        {/* Decorative background accent */}
        <div className="absolute inset-0 bg-radial-gradient from-soft-mint/5 to-transparent rounded-3xl pointer-events-none" />

        {/* Upload Icon with subtle bounce animation */}
        <motion.div
          animate={isDragging ? { y: -8 } : { y: 0 }}
          transition={{ repeat: Infinity, duration: 1.5, repeatType: "reverse" }}
          className={`p-4 rounded-2xl mb-5 flex items-center justify-center ${
            isDragging ? "bg-forest-green text-warm-ivory" : "bg-forest-green/10 text-forest-green"
          }`}
        >
          <UploadCloud className="w-8 sm:w-10 h-8 sm:h-10" />
        </motion.div>

        <h3 className="font-serif text-xl sm:text-2xl font-bold text-deep-charcoal mb-2">
          {isDragging ? "Drop your resume here" : "Upload your resume"}
        </h3>
        
        <p className="text-sm text-deep-charcoal/70 max-w-sm mb-6 leading-relaxed">
          Drag and drop your PDF resume here, or <span className="text-forest-green font-semibold underline hover:text-deep-charcoal">browse files</span>
        </p>

        {/* Requirements */}
        <div className="flex items-center gap-4 text-xs font-semibold text-deep-charcoal/40 uppercase tracking-wider bg-soft-beige/50 px-4 py-2 rounded-full border border-forest-green/5">
          <span>PDF Format Only</span>
          <span>•</span>
          <span>Max 5 MB</span>
        </div>
      </motion.div>

      {/* Error and Success Indicators */}
      {errorMsg && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex items-start gap-3 p-4 rounded-2xl border border-red-200 bg-red-50 text-red-800 text-sm leading-relaxed"
        >
          <FileWarning className="w-5 h-5 shrink-0 text-red-600 mt-0.5" />
          <div>
            <span className="font-semibold block mb-0.5">Upload Error</span>
            {errorMsg}
          </div>
        </motion.div>
      )}

      {fileName && !errorMsg && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-6 flex items-center justify-between p-4 rounded-2xl border border-forest-green/10 bg-soft-mint/10 text-deep-charcoal text-sm"
        >
          <div className="flex items-center gap-3">
            <div className="bg-forest-green/10 text-forest-green p-2 rounded-lg">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <span className="font-semibold block truncate max-w-xs sm:max-w-md">
                {fileName}
              </span>
              <span className="text-xs text-deep-charcoal/50">Ready for evaluation</span>
            </div>
          </div>
          <CheckCircle className="w-5 h-5 text-forest-green shrink-0" />
        </motion.div>
      )}
    </div>
  );
}
